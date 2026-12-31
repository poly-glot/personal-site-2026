import CoreText
import Foundation

struct Request: Decodable {
    let text: String
    let size: Double
}

struct Outline: Encodable {
    let d: String
    let advance: Double
}

func fail(_ message: String) -> Never {
    FileHandle.standardError.write(Data((message + "\n").utf8))
    exit(1)
}

func rounded(_ value: CGFloat) -> Double {
    (Double(value) * 100).rounded() / 100
}

func format(_ value: CGFloat) -> String {
    let number = rounded(value)
    return number == number.rounded() ? String(Int(number)) : String(number)
}

func pathData(_ path: CGPath, at origin: CGPoint) -> String {
    var data = ""

    path.applyWithBlock { pointer in
        let element = pointer.pointee
        let command: String
        let count: Int

        switch element.type {
        case .moveToPoint: (command, count) = ("M", 1)
        case .addLineToPoint: (command, count) = ("L", 1)
        case .addQuadCurveToPoint: (command, count) = ("Q", 2)
        case .addCurveToPoint: (command, count) = ("C", 3)
        case .closeSubpath: (command, count) = ("Z", 0)
        @unknown default: fail("unknown path element")
        }

        let coordinates = (0..<count).map { index in
            let point = element.points[index]
            return "\(format(origin.x + point.x)) \(format(-(origin.y + point.y)))"
        }

        data += command + coordinates.joined(separator: " ")
    }

    return data
}

func outline(_ request: Request, using descriptor: CTFontDescriptor) -> Outline {
    let font = CTFontCreateWithFontDescriptor(descriptor, CGFloat(request.size), nil)

    for scalar in request.text.unicodeScalars {
        let units = Array(String(scalar).utf16)
        var glyphs = [CGGlyph](repeating: 0, count: units.count)

        if !CTFontGetGlyphsForCharacters(font, units, &glyphs, units.count) {
            fail("no glyph for U+\(String(format: "%04X", scalar.value)) in \"\(request.text)\"")
        }
    }

    let attributes = [kCTFontAttributeName: font] as CFDictionary
    let line = CTLineCreateWithAttributedString(CFAttributedStringCreate(nil, request.text as CFString, attributes)!)
    var data = ""

    for run in CTLineGetGlyphRuns(line) as! [CTRun] {
        let count = CTRunGetGlyphCount(run)
        var glyphs = [CGGlyph](repeating: 0, count: count)
        var positions = [CGPoint](repeating: .zero, count: count)

        CTRunGetGlyphs(run, CFRange(), &glyphs)
        CTRunGetPositions(run, CFRange(), &positions)

        for (glyph, position) in zip(glyphs, positions) {
            if let path = CTFontCreatePathForGlyph(font, glyph, nil) {
                data += pathData(path, at: position)
            }
        }
    }

    return Outline(d: data, advance: rounded(CGFloat(CTLineGetTypographicBounds(line, nil, nil, nil))))
}

guard CommandLine.arguments.count == 2 else {
    fail("usage: outline <font file>")
}

let fontPath = CommandLine.arguments[1]
let fontURL = URL(fileURLWithPath: fontPath) as CFURL

guard let descriptor = (CTFontManagerCreateFontDescriptorsFromURL(fontURL) as? [CTFontDescriptor])?.first else {
    fail("cannot load font \(fontPath)")
}

guard let requests = try? JSONDecoder().decode([Request].self, from: FileHandle.standardInput.readDataToEndOfFile()) else {
    fail("stdin is not a JSON array of {text, size}")
}

let results = requests.map { outline($0, using: descriptor) }
FileHandle.standardOutput.write(try! JSONEncoder().encode(results))
