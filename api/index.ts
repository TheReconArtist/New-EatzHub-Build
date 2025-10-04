import express from "express"
import cors from "cors"
import helmet from "helmet"
import { createServer } from "http"
import { Server } from "socket.io"
import pino from "pino"
import { PrismaClient } from "@prisma/client"
import { register } from "prom-client"

const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  transport: {
    target: "pino-pretty",
    options: {
      colorize: true,
    },
  },
})

const prisma = new PrismaClient()
const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.NEXT_PUBLIC_URL || "http://localhost:3000",
    credentials: true,
  },
})

// Middleware
app.use(helmet())
app.use(
  cors({
    origin: process.env.NEXT_PUBLIC_URL || "http://localhost:3000",
    credentials: true,
  }),
)
app.use(express.json())

// Request logging
app.use((req, res, next) => {
  logger.info({ method: req.method, url: req.url }, "Incoming request")
  next()
})

// Health check endpoint
app.get("/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    res.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: "connected",
    })
  } catch (error) {
    logger.error(error, "Health check failed")
    res.status(503).json({
      status: "unhealthy",
      timestamp: new Date().toISOString(),
      database: "disconnected",
    })
  }
})

// Prometheus metrics endpoint
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", register.contentType)
  res.end(await register.metrics())
})

// OpenAPI schema endpoint
app.get("/openapi.json", (req, res) => {
  res.json({
    openapi: "3.0.0",
    info: {
      title: "EatzHub API",
      version: "1.0.0",
      description: "Food delivery platform API with zero commission for restaurants",
    },
    servers: [
      {
        url: process.env.API_URL || "http://localhost:4000",
        description: "API Server",
      },
    ],
    paths: {
      "/health": {
        get: {
          summary: "Health check",
          responses: {
            "200": {
              description: "Service is healthy",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      status: { type: "string" },
                      timestamp: { type: "string" },
                      uptime: { type: "number" },
                      database: { type: "string" },
                    },
                  },
                },
              },
            },
          },
        },
      },
      "/api/dashboard/metrics": {
        get: {
          summary: "Get dashboard metrics",
          description: "Returns 30-day metrics for admin dashboard",
          responses: {
            "200": {
              description: "Dashboard metrics",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      orders: { type: "number" },
                      salesVolume: { type: "number" },
                      restaurants: { type: "number" },
                      views: { type: "number" },
                      deliveryFee: { type: "number" },
                      staticFee: { type: "number" },
                      dynamicFee: { type: "number" },
                      totalFee: { type: "number" },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  })
})

// Dashboard metrics endpoint
app.get("/api/dashboard/metrics", async (req, res) => {
  try {
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const [ordersCount, salesVolume, restaurantsCount, deliveryFeeSum, staticFeeSum, dynamicFeeSum] = await Promise.all(
      [
        prisma.order.count({
          where: { createdAt: { gte: thirtyDaysAgo } },
        }),
        prisma.order.aggregate({
          where: { createdAt: { gte: thirtyDaysAgo } },
          _sum: { total: true },
        }),
        prisma.restaurant.count({ where: { isActive: true } }),
        prisma.order.aggregate({
          where: { createdAt: { gte: thirtyDaysAgo } },
          _sum: { deliveryFee: true },
        }),
        prisma.order.aggregate({
          where: { createdAt: { gte: thirtyDaysAgo } },
          _sum: { staticFee: true },
        }),
        prisma.order.aggregate({
          where: { createdAt: { gte: thirtyDaysAgo } },
          _sum: { dynamicFee: true },
        }),
      ],
    )

    const totalFee =
      (deliveryFeeSum._sum.deliveryFee || 0) + (staticFeeSum._sum.staticFee || 0) + (dynamicFeeSum._sum.dynamicFee || 0)

    res.json({
      orders: ordersCount,
      salesVolume: salesVolume._sum.total || 0,
      restaurants: restaurantsCount,
      views: 85218, // This would come from analytics table
      deliveryFee: deliveryFeeSum._sum.deliveryFee || 0,
      staticFee: staticFeeSum._sum.staticFee || 0,
      dynamicFee: dynamicFeeSum._sum.dynamicFee || 0,
      totalFee,
    })
  } catch (error) {
    logger.error(error, "Failed to fetch dashboard metrics")
    res.status(500).json({ error: "Failed to fetch metrics" })
  }
})

// WebSocket for real-time updates
io.on("connection", (socket) => {
  logger.info({ socketId: socket.id }, "Client connected")

  socket.on("disconnect", () => {
    logger.info({ socketId: socket.id }, "Client disconnected")
  })

  socket.on("subscribe:orders", () => {
    socket.join("orders")
    logger.info({ socketId: socket.id }, "Subscribed to orders")
  })

  socket.on("subscribe:deliveries", () => {
    socket.join("deliveries")
    logger.info({ socketId: socket.id }, "Subscribed to deliveries")
  })
})

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error(err, "Unhandled error")
  res.status(500).json({ error: "Internal server error" })
})

const PORT = process.env.PORT || 4000

httpServer.listen(PORT, () => {
  logger.info({ port: PORT }, "EatzHub API Server started")
  logger.info({ url: `http://localhost:${PORT}/health` }, "Health check available")
  logger.info({ url: `http://localhost:${PORT}/openapi.json` }, "OpenAPI schema available")
})

// Graceful shutdown
process.on("SIGTERM", async () => {
  logger.info("SIGTERM received, shutting down gracefully")
  await prisma.$disconnect()
  httpServer.close(() => {
    logger.info("Server closed")
    process.exit(0)
  })
})

export { io }
