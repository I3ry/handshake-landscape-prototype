import Foundation

public struct Job: Codable, Identifiable, Equatable {
    public let id: String
    public let name: String
    public let company: String
    public let initials: String
    public let location: String
    public let mode: String
    public let type: String
    public let pay: String
    public let duration: String
    public let deadline: String
    public let skills: [String]
    public let about: String
    public let tasks: [String]
    public let role: String
    public let posted: String
    public let collection: Bool
    public let postedDays: Int
}

public enum JobFilter: String, CaseIterable {
    case all = "All", internship = "Internships", fullTime = "Full-time", remote = "Remote"
}

/// Owns session state independently from the window layout.
public struct JobStore {
    public let jobs: [Job]
    public private(set) var query = ""
    public private(set) var filter: JobFilter = .all
    public private(set) var savedOnly = false
    public private(set) var saved: Set<String> = []
    public private(set) var applied: Set<String> = []
    public private(set) var selectedID: String?
    public private(set) var showingDetail = false

    public init(jobs: [Job]) {
        self.jobs = jobs
        self.selectedID = jobs.first?.id
    }

    public var results: [Job] {
        let terms = query.lowercased().split(whereSeparator: \.isWhitespace)
        return jobs.filter { job in
            if savedOnly && !saved.contains(job.id) { return false }
            switch filter {
            case .all: break
            case .internship: if job.type != "Internship" { return false }
            case .fullTime: if job.type != "Full-time" { return false }
            case .remote: if job.mode != "Remote" { return false }
            }
            let text = ([job.name, job.company, job.location, job.mode, job.type, job.role] + job.skills).joined(separator: " ").lowercased()
            return terms.allSatisfy { text.contains($0) }
        }
    }

    public var selectedJob: Job? { results.first { $0.id == selectedID } }
    public mutating func setQuery(_ value: String) { query = value; reconcile() }
    public mutating func setFilter(_ value: JobFilter) { filter = value; reconcile() }
    public mutating func setSavedOnly(_ value: Bool) { savedOnly = value; showingDetail = false; reconcile() }
    public mutating func open(_ id: String) {
        guard results.contains(where: { $0.id == id }) else { return }
        selectedID = id
        showingDetail = true
    }
    public mutating func back() { showingDetail = false }
    public mutating func toggleSaved(_ id: String) {
        guard jobs.contains(where: { $0.id == id }) else { return }
        if saved.contains(id) { saved.remove(id) } else { saved.insert(id) }
        reconcile()
    }
    public mutating func apply(_ id: String) {
        guard jobs.contains(where: { $0.id == id }) else { return }
        applied.insert(id)
    }
    public mutating func clearSearch() { query = ""; filter = .all; reconcile() }
    private mutating func reconcile() {
        if !results.contains(where: { $0.id == selectedID }) {
            selectedID = results.first?.id
            showingDetail = false
        }
    }
    /// A wide landscape window must still have room for two usable panes.
    public static func usesSplit(width: Double, height: Double) -> Bool {
        width >= 600 && width > height
    }
}
