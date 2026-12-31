// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "LandscapeCore",
    platforms: [.iOS(.v16), .macOS(.v13)],
    products: [.library(name: "LandscapeCore", targets: ["LandscapeCore"])],
    targets: [
        .target(name: "LandscapeCore"),
        .testTarget(name: "LandscapeCoreTests", dependencies: ["LandscapeCore"])
    ]
)
