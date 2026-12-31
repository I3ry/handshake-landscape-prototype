import XCTest
@testable import LandscapeCore

final class JobStoreTests: XCTestCase {
    private func makeStore() throws -> JobStore {
        let source = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
            .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
            .appendingPathComponent("shared/jobs.json")
        return JobStore(jobs: try JSONDecoder().decode([Job].self, from: Data(contentsOf: source)))
    }

    func testSearchAndFilter() throws {
        var store = try makeStore()
        XCTAssertEqual(store.results.count, 6)
        store.setQuery("python")
        XCTAssertEqual(store.results.map(\.id), ["j1", "j2", "j4"])
        store.setFilter(.internship)
        XCTAssertEqual(store.results.map(\.id), ["j1", "j2"])
        store.setQuery("no match")
        XCTAssertNil(store.selectedJob)
    }

    func testRotationDoesNotMutateSession() throws {
        var store = try makeStore()
        store.setFilter(.remote)
        store.open("j6")
        store.toggleSaved("j6")
        store.apply("j6")
        XCTAssertFalse(JobStore.usesSplit(width: 390, height: 844))
        XCTAssertTrue(JobStore.usesSplit(width: 844, height: 390))
        XCTAssertTrue(JobStore.usesSplit(width: 1024, height: 768))
        XCTAssertFalse(JobStore.usesSplit(width: 500, height: 400))
        XCTAssertEqual(store.selectedID, "j6")
        XCTAssertTrue(store.saved.contains("j6"))
        XCTAssertTrue(store.applied.contains("j6"))
        XCTAssertEqual(store.filter, .remote)
    }

    func testSavedSelectionReconciles() throws {
        var store = try makeStore()
        store.toggleSaved("j2")
        store.setSavedOnly(true)
        store.open("j2")
        store.toggleSaved("j2")
        XCTAssertTrue(store.results.isEmpty)
        XCTAssertNil(store.selectedID)
        XCTAssertFalse(store.showingDetail)
    }
}
