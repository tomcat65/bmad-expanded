import Foundation
import CoreGraphics
import UIKit

/**
 * Shared Preview Overlay Utilities for iOS
 * Provides consistent overlay rendering across the application
 */
public class PreviewOverlayUtils {
    
    // MARK: - Constants
    
    public struct Colors {
        public static let textRegion = UIColor.systemRed
        public static let watermarkRegion = UIColor.systemBlue
        public static let highConfidence = UIColor.systemGreen
        public static let mediumConfidence = UIColor.systemOrange
        public static let lowConfidence = UIColor.systemRed
    }
    
    public struct Metrics {
        public static let minStrokeWidth: CGFloat = 1.0
        public static let maxStrokeWidth: CGFloat = 5.0
        public static let cornerRadius: CGFloat = 4.0
        public static let shadowOffset = CGSize(width: 2, height: 2)
        public static let shadowBlur: CGFloat = 4.0
        public static let labelFontSize: CGFloat = 10.0
    }
    
    // MARK: - Path Generation
    
    /**
     * Generate bezier path for region with optional rounding
     */
    public static func generatePath(
        for rect: CGRect,
        cornerRadius: CGFloat = Metrics.cornerRadius
    ) -> UIBezierPath {
        return UIBezierPath(roundedRect: rect, cornerRadius: cornerRadius)
    }
    
    /**
     * Generate path with arrow indicator
     */
    public static func generateArrowPath(
        from start: CGPoint,
        to end: CGPoint,
        arrowSize: CGFloat = 10
    ) -> UIBezierPath {
        let path = UIBezierPath()
        path.move(to: start)
        path.addLine(to: end)
        
        // Calculate arrow head
        let angle = atan2(end.y - start.y, end.x - start.x)
        let arrowAngle: CGFloat = .pi / 6
        
        let arrow1 = CGPoint(
            x: end.x - arrowSize * cos(angle - arrowAngle),
            y: end.y - arrowSize * sin(angle - arrowAngle)
        )
        let arrow2 = CGPoint(
            x: end.x - arrowSize * cos(angle + arrowAngle),
            y: end.y - arrowSize * sin(angle + arrowAngle)
        )
        
        path.move(to: arrow1)
        path.addLine(to: end)
        path.addLine(to: arrow2)
        
        return path
    }
    
    // MARK: - Color Utilities
    
    /**
     * Get color for confidence level
     */
    public static func colorForConfidence(_ confidence: Float) -> UIColor {
        switch confidence {
        case 0.8...1.0:
            return Colors.highConfidence
        case 0.5..<0.8:
            return Colors.mediumConfidence
        default:
            return Colors.lowConfidence
        }
    }
    
    /**
     * Generate gradient colors for region
     */
    public static func gradientColors(
        for baseColor: UIColor,
        alpha: CGFloat
    ) -> [CGColor] {
        return [
            baseColor.withAlphaComponent(alpha).cgColor,
            baseColor.withAlphaComponent(alpha * 0.5).cgColor,
            baseColor.withAlphaComponent(alpha * 0.2).cgColor
        ]
    }
    
    // MARK: - Drawing Utilities
    
    /**
     * Configure context for shadow drawing
     */
    public static func configureShadow(
        in context: CGContext,
        opacity: Float = 0.3
    ) {
        context.setShadow(
            offset: Metrics.shadowOffset,
            blur: Metrics.shadowBlur,
            color: UIColor.black.withAlphaComponent(CGFloat(opacity)).cgColor
        )
    }
    
    /**
     * Draw gradient fill in rect
     */
    public static func drawGradientFill(
        in context: CGContext,
        rect: CGRect,
        colors: [CGColor],
        cornerRadius: CGFloat = Metrics.cornerRadius
    ) {
        guard let gradient = CGGradient(
            colorsSpace: CGColorSpaceCreateDeviceRGB(),
            colors: colors as CFArray,
            locations: [0, 0.5, 1]
        ) else { return }
        
        context.saveGState()
        
        let path = UIBezierPath(roundedRect: rect, cornerRadius: cornerRadius)
        context.addPath(path.cgPath)
        context.clip()
        
        context.drawLinearGradient(
            gradient,
            start: rect.origin,
            end: CGPoint(x: rect.maxX, y: rect.maxY),
            options: []
        )
        
        context.restoreGState()
    }
    
    /**
     * Draw dashed stroke
     */
    public static func drawDashedStroke(
        in context: CGContext,
        path: UIBezierPath,
        color: UIColor,
        lineWidth: CGFloat,
        pattern: [CGFloat] = [6, 3]
    ) {
        context.saveGState()
        
        context.setStrokeColor(color.cgColor)
        context.setLineWidth(lineWidth)
        context.setLineDash(phase: 0, lengths: pattern)
        context.addPath(path.cgPath)
        context.strokePath()
        
        context.restoreGState()
    }
    
    // MARK: - Label Drawing
    
    /**
     * Draw text label with background
     */
    public static func drawLabel(
        _ text: String,
        at point: CGPoint,
        in context: CGContext,
        font: UIFont = UIFont.systemFont(ofSize: Metrics.labelFontSize, weight: .medium),
        textColor: UIColor = .white,
        backgroundColor: UIColor = UIColor.black.withAlphaComponent(0.7),
        padding: CGFloat = 4
    ) {
        let attributes: [NSAttributedString.Key: Any] = [
            .font: font,
            .foregroundColor: textColor
        ]
        
        let size = text.size(withAttributes: attributes)
        let bgRect = CGRect(
            x: point.x - padding,
            y: point.y - size.height - padding,
            width: size.width + padding * 2,
            height: size.height + padding * 2
        )
        
        // Draw background
        context.setFillColor(backgroundColor.cgColor)
        let bgPath = UIBezierPath(roundedRect: bgRect, cornerRadius: 2)
        context.addPath(bgPath.cgPath)
        context.fillPath()
        
        // Draw text
        text.draw(at: CGPoint(x: point.x, y: point.y - size.height), withAttributes: attributes)
    }
    
    // MARK: - Animation Utilities
    
    /**
     * Generate animation keyframes for pulsing effect
     */
    public static func generatePulseKeyframes(
        duration: TimeInterval,
        frameCount: Int = 30
    ) -> [(time: TimeInterval, scale: CGFloat)] {
        var keyframes: [(TimeInterval, CGFloat)] = []
        
        for i in 0..<frameCount {
            let progress = Double(i) / Double(frameCount - 1)
            let time = duration * progress
            
            // Sine wave for smooth pulsing
            let scale = 1.0 + 0.1 * sin(progress * .pi * 2)
            keyframes.append((time, CGFloat(scale)))
        }
        
        return keyframes
    }
    
    /**
     * Generate shimmer gradient locations
     */
    public static func generateShimmerLocations(
        progress: CGFloat
    ) -> [NSNumber] {
        let start = progress - 0.3
        let middle = progress
        let end = progress + 0.3
        
        return [
            NSNumber(value: max(0, start)),
            NSNumber(value: progress),
            NSNumber(value: min(1, end))
        ]
    }
    
    // MARK: - Performance Utilities
    
    /**
     * Check if region is visible in viewport
     */
    public static func isRegionVisible(
        _ rect: CGRect,
        in viewport: CGRect,
        padding: CGFloat = 50
    ) -> Bool {
        let expandedViewport = viewport.insetBy(dx: -padding, dy: -padding)
        return expandedViewport.intersects(rect)
    }
    
    /**
     * Calculate optimal stroke width based on image size
     */
    public static func optimalStrokeWidth(
        for imageSize: CGSize,
        baseWidth: CGFloat = 3
    ) -> CGFloat {
        let scale = min(imageSize.width, imageSize.height) / 1000
        let width = baseWidth * scale
        return max(Metrics.minStrokeWidth, min(width, Metrics.maxStrokeWidth))
    }
    
    /**
     * Merge overlapping regions for performance
     */
    public static func mergeOverlappingRegions(
        _ regions: [CGRect],
        threshold: CGFloat = 10
    ) -> [CGRect] {
        guard !regions.isEmpty else { return [] }
        
        var merged: [CGRect] = []
        var sorted = regions.sorted { $0.minX < $1.minX }
        
        var current = sorted[0]
        for i in 1..<sorted.count {
            let next = sorted[i]
            
            if current.insetBy(dx: -threshold, dy: -threshold).intersects(next) {
                current = current.union(next)
            } else {
                merged.append(current)
                current = next
            }
        }
        merged.append(current)
        
        return merged
    }
}

// MARK: - Extensions

public extension CGRect {
    /**
     * Get center point of rect
     */
    var center: CGPoint {
        return CGPoint(x: midX, y: midY)
    }
    
    /**
     * Get corner points
     */
    var corners: [CGPoint] {
        return [
            CGPoint(x: minX, y: minY), // Top left
            CGPoint(x: maxX, y: minY), // Top right
            CGPoint(x: maxX, y: maxY), // Bottom right
            CGPoint(x: minX, y: maxY)  // Bottom left
        ]
    }
    
    /**
     * Expand rect by given amount
     */
    func expanded(by amount: CGFloat) -> CGRect {
        return insetBy(dx: -amount, dy: -amount)
    }
}