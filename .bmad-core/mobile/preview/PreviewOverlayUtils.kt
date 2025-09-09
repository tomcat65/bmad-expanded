package com.imgdoc.core.preview

import android.graphics.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import kotlin.math.*

/**
 * Shared Preview Overlay Utilities for Android
 * Provides consistent overlay rendering across the application
 */
object PreviewOverlayUtils {
    
    // Constants
    object Colors {
        val textRegion = Color.Red
        val watermarkRegion = Color.Blue
        val highConfidence = Color.Green
        val mediumConfidence = Color(0xFFFFA500) // Orange
        val lowConfidence = Color.Red
    }
    
    object Metrics {
        const val MIN_STROKE_WIDTH = 1f
        const val MAX_STROKE_WIDTH = 5f
        const val CORNER_RADIUS = 8f
        const val SHADOW_OFFSET_X = 2f
        const val SHADOW_OFFSET_Y = 2f
        const val SHADOW_BLUR = 4f
        const val LABEL_FONT_SIZE = 24f
    }
    
    // Path Generation
    
    /**
     * Generate path for region with optional rounding
     */
    fun generatePath(
        rect: RectF,
        cornerRadius: Float = Metrics.CORNER_RADIUS
    ): Path {
        return Path().apply {
            addRoundRect(rect, cornerRadius, cornerRadius, Path.Direction.CW)
        }
    }
    
    /**
     * Generate path with arrow indicator
     */
    fun generateArrowPath(
        start: PointF,
        end: PointF,
        arrowSize: Float = 10f
    ): Path {
        val path = Path()
        path.moveTo(start.x, start.y)
        path.lineTo(end.x, end.y)
        
        // Calculate arrow head
        val angle = atan2((end.y - start.y).toDouble(), (end.x - start.x).toDouble()).toFloat()
        val arrowAngle = PI.toFloat() / 6
        
        val arrow1 = PointF(
            end.x - arrowSize * cos(angle - arrowAngle),
            end.y - arrowSize * sin(angle - arrowAngle)
        )
        val arrow2 = PointF(
            end.x - arrowSize * cos(angle + arrowAngle),
            end.y - arrowSize * sin(angle + arrowAngle)
        )
        
        path.moveTo(arrow1.x, arrow1.y)
        path.lineTo(end.x, end.y)
        path.lineTo(arrow2.x, arrow2.y)
        
        return path
    }
    
    // Color Utilities
    
    /**
     * Get color for confidence level
     */
    fun colorForConfidence(confidence: Float): Color {
        return when {
            confidence >= 0.8f -> Colors.highConfidence
            confidence >= 0.5f -> Colors.mediumConfidence
            else -> Colors.lowConfidence
        }
    }
    
    /**
     * Generate gradient colors for region
     */
    fun gradientColors(
        baseColor: Color,
        alpha: Float
    ): IntArray {
        return intArrayOf(
            baseColor.copy(alpha = alpha).toArgb(),
            baseColor.copy(alpha = alpha * 0.5f).toArgb(),
            baseColor.copy(alpha = alpha * 0.2f).toArgb()
        )
    }
    
    // Drawing Utilities
    
    /**
     * Configure paint for shadow drawing
     */
    fun configureShadow(
        paint: Paint,
        opacity: Float = 0.3f
    ) {
        paint.setShadowLayer(
            Metrics.SHADOW_BLUR,
            Metrics.SHADOW_OFFSET_X,
            Metrics.SHADOW_OFFSET_Y,
            Color.Black.copy(alpha = opacity).toArgb()
        )
    }
    
    /**
     * Draw gradient fill in rect
     */
    fun drawGradientFill(
        canvas: Canvas,
        rect: RectF,
        colors: IntArray,
        cornerRadius: Float = Metrics.CORNER_RADIUS
    ) {
        val gradient = LinearGradient(
            rect.left, rect.top,
            rect.right, rect.bottom,
            colors,
            floatArrayOf(0f, 0.5f, 1f),
            Shader.TileMode.CLAMP
        )
        
        val paint = Paint().apply {
            shader = gradient
            isAntiAlias = true
        }
        
        canvas.drawRoundRect(rect, cornerRadius, cornerRadius, paint)
    }
    
    /**
     * Draw dashed stroke
     */
    fun drawDashedStroke(
        canvas: Canvas,
        path: Path,
        color: Color,
        strokeWidth: Float,
        pattern: FloatArray = floatArrayOf(12f, 6f)
    ) {
        val paint = Paint().apply {
            style = Paint.Style.STROKE
            this.color = color.toArgb()
            this.strokeWidth = strokeWidth
            pathEffect = DashPathEffect(pattern, 0f)
            isAntiAlias = true
        }
        
        canvas.drawPath(path, paint)
    }
    
    // Label Drawing
    
    /**
     * Draw text label with background
     */
    fun drawLabel(
        canvas: Canvas,
        text: String,
        point: PointF,
        textColor: Color = Color.White,
        backgroundColor: Color = Color.Black.copy(alpha = 0.7f),
        fontSize: Float = Metrics.LABEL_FONT_SIZE,
        padding: Float = 8f
    ) {
        val textPaint = Paint().apply {
            color = textColor.toArgb()
            textSize = fontSize
            isAntiAlias = true
            typeface = Typeface.DEFAULT_BOLD
        }
        
        val bgPaint = Paint().apply {
            color = backgroundColor.toArgb()
            style = Paint.Style.FILL
            isAntiAlias = true
        }
        
        // Measure text
        val textBounds = Rect()
        textPaint.getTextBounds(text, 0, text.length, textBounds)
        
        // Draw background
        val bgRect = RectF(
            point.x - padding,
            point.y - textBounds.height() - padding,
            point.x + textBounds.width() + padding,
            point.y + padding
        )
        canvas.drawRoundRect(bgRect, 4f, 4f, bgPaint)
        
        // Draw text
        canvas.drawText(text, point.x, point.y, textPaint)
    }
    
    /**
     * Draw confidence percentage
     */
    fun drawConfidenceText(
        canvas: Canvas,
        rect: RectF,
        confidence: Float,
        textPaint: Paint
    ) {
        val percentage = (confidence * 100).toInt()
        val text = "$percentage%"
        
        val bgPaint = Paint().apply {
            color = Color.Black.copy(alpha = 0.6f).toArgb()
            style = Paint.Style.FILL
            isAntiAlias = true
        }
        
        val textBounds = Rect()
        textPaint.getTextBounds(text, 0, text.length, textBounds)
        
        val bgRect = RectF(
            rect.right - textBounds.width() - 12f,
            rect.bottom - textBounds.height() - 8f,
            rect.right - 4f,
            rect.bottom - 4f
        )
        
        canvas.drawRoundRect(bgRect, 4f, 4f, bgPaint)
        canvas.drawText(
            text,
            rect.right - textBounds.width() - 8f,
            rect.bottom - 8f,
            textPaint
        )
    }
    
    // Animation Utilities
    
    /**
     * Generate animation values for pulsing effect
     */
    fun generatePulseValues(
        duration: Long,
        frameCount: Int = 30
    ): List<Pair<Long, Float>> {
        return (0 until frameCount).map { i ->
            val progress = i.toFloat() / (frameCount - 1)
            val time = (duration * progress).toLong()
            
            // Sine wave for smooth pulsing
            val scale = 1f + 0.1f * sin(progress * PI * 2).toFloat()
            time to scale
        }
    }
    
    /**
     * Generate shimmer gradient positions
     */
    fun generateShimmerPositions(
        progress: Float
    ): FloatArray {
        val start = (progress - 0.3f).coerceIn(0f, 1f)
        val middle = progress
        val end = (progress + 0.3f).coerceIn(0f, 1f)
        
        return floatArrayOf(start, middle, end)
    }
    
    // Performance Utilities
    
    /**
     * Check if region is visible in viewport
     */
    fun isRegionVisible(
        rect: RectF,
        viewport: RectF,
        padding: Float = 50f
    ): Boolean {
        val expandedViewport = RectF(
            viewport.left - padding,
            viewport.top - padding,
            viewport.right + padding,
            viewport.bottom + padding
        )
        return RectF.intersects(expandedViewport, rect)
    }
    
    /**
     * Calculate optimal stroke width based on image size
     */
    fun optimalStrokeWidth(
        imageWidth: Int,
        imageHeight: Int,
        baseWidth: Float = 3f
    ): Float {
        val scale = min(imageWidth, imageHeight) / 1000f
        val width = baseWidth * scale
        return width.coerceIn(Metrics.MIN_STROKE_WIDTH, Metrics.MAX_STROKE_WIDTH)
    }
    
    /**
     * Merge overlapping regions for performance
     */
    fun mergeOverlappingRegions(
        regions: List<RectF>,
        threshold: Float = 10f
    ): List<RectF> {
        if (regions.isEmpty()) return emptyList()
        
        val merged = mutableListOf<RectF>()
        val sorted = regions.sortedBy { it.left }
        
        var current = RectF(sorted[0])
        
        for (i in 1 until sorted.size) {
            val next = sorted[i]
            val expandedCurrent = RectF(
                current.left - threshold,
                current.top - threshold,
                current.right + threshold,
                current.bottom + threshold
            )
            
            if (RectF.intersects(expandedCurrent, next)) {
                current.union(next)
            } else {
                merged.add(RectF(current))
                current = RectF(next)
            }
        }
        merged.add(current)
        
        return merged
    }
    
    /**
     * Convert normalized rect to pixel coordinates
     */
    fun denormalizeRect(
        normalizedRect: RectF,
        width: Int,
        height: Int
    ): RectF {
        return RectF(
            normalizedRect.left * width,
            normalizedRect.top * height,
            normalizedRect.right * width,
            normalizedRect.bottom * height
        )
    }
}

// Extensions

/**
 * Extension functions for RectF
 */
fun RectF.center(): PointF {
    return PointF(centerX(), centerY())
}

fun RectF.corners(): List<PointF> {
    return listOf(
        PointF(left, top),     // Top left
        PointF(right, top),    // Top right
        PointF(right, bottom), // Bottom right
        PointF(left, bottom)   // Bottom left
    )
}

fun RectF.expanded(by: Float): RectF {
    return RectF(
        left - by,
        top - by,
        right + by,
        bottom + by
    )
}

/**
 * Extension functions for Canvas
 */
fun Canvas.drawTextWithBackground(
    text: String,
    x: Float,
    y: Float,
    textPaint: Paint,
    bgColor: Int = Color.Black.copy(alpha = 0.7f).toArgb(),
    padding: Float = 4f
) {
    val bgPaint = Paint().apply {
        color = bgColor
        style = Paint.Style.FILL
    }
    
    val textBounds = Rect()
    textPaint.getTextBounds(text, 0, text.length, textBounds)
    
    val bgRect = RectF(
        x - padding,
        y - textBounds.height() - padding,
        x + textBounds.width() + padding,
        y + padding
    )
    
    drawRoundRect(bgRect, 4f, 4f, bgPaint)
    drawText(text, x, y, textPaint)
}