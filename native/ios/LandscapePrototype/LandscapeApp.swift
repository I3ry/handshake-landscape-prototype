import SwiftUI

@main
struct LandscapeApp: App {
    private let loaded: Result<[Job], Error> = Result {
        guard let url = Bundle.main.url(forResource: "jobs", withExtension: "json") else {
            throw CocoaError(.fileNoSuchFile)
        }
        return try JSONDecoder().decode([Job].self, from: Data(contentsOf: url))
    }

    var body: some Scene {
        WindowGroup {
            switch loaded {
            case .success(let jobs): CareerScreen(jobs: jobs)
            case .failure: VStack(spacing: 12) {
                Text("Prototype data unavailable").font(.headline)
                Text("Rebuild the app with the bundled fictional jobs.json file.")
                    .multilineTextAlignment(.center).foregroundColor(.secondary)
            }.padding()
            }
        }
    }
}

private let ink = Color(red: 0.04, green: 0.23, blue: 0.21)
private let citrus = Color(red: 0.85, green: 0.98, blue: 0.37)
private let paper = Color(red: 0.96, green: 0.98, blue: 0.94)

struct CareerScreen: View {
    @State private var store: JobStore
    @State private var pendingApplication: String?

    init(jobs: [Job]) { _store = State(initialValue: JobStore(jobs: jobs)) }

    var body: some View {
        GeometryReader { geometry in
            let split = JobStore.usesSplit(width: Double(geometry.size.width), height: Double(geometry.size.height))
            VStack(spacing: 0) {
                header(split: split, compact: geometry.size.height < 450)
                if split {
                    HStack(spacing: 0) {
                        listPane(split: true)
                            .frame(width: max(260, min(460, geometry.size.width * 0.40)))
                        Divider()
                        detailPane(split: true)
                            .frame(maxWidth: .infinity, maxHeight: .infinity)
                    }
                } else if store.showingDetail && store.selectedJob != nil {
                    detailPane(split: false)
                } else {
                    listPane(split: false)
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(paper)
        }
        .tint(ink)
        .preferredColorScheme(.light)
        .alert("Submit mock application?", isPresented: Binding(
            get: { pendingApplication != nil },
            set: { if !$0 { pendingApplication = nil } }
        ), presenting: pendingApplication) { id in
            Button("Cancel", role: .cancel) { pendingApplication = nil }
            Button("Confirm demo application") {
                store.apply(id)
                pendingApplication = nil
            }
        } message: { _ in
            Text("No information is sent to an employer. This is an in-memory demonstration.")
        }
    }

    private func header(split: Bool, compact: Bool) -> some View {
        HStack(spacing: 12) {
            Image(systemName: "rectangle.split.2x1")
                .font(.system(size: 22, weight: .semibold))
                .foregroundColor(citrus)
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 2) {
                Text("Career workspace").font(compact ? .headline : .title3.bold())
                Text("Handshake landscape challenge").font(.caption)
            }
            Spacer(minLength: 4)
            VStack(alignment: .trailing, spacing: 3) {
                Text("Prototype with made-up data").font(.caption2.bold()).foregroundColor(citrus).multilineTextAlignment(.trailing)
                if !compact { Text(split ? "Landscape • two panes" : "Single pane").font(.caption2) }
            }
        }
        .foregroundColor(.white)
        .padding(.horizontal, 16).padding(.vertical, compact ? 8 : 13)
        .background(ink)
    }

    private func listPane(split: Bool) -> some View {
        VStack(alignment: .leading, spacing: 9) {
            HStack {
                Text(store.savedOnly ? "Saved jobs" : "Discover jobs").font(.title3.bold())
                Spacer(minLength: 4)
                Button(store.savedOnly ? "All jobs" : "Saved (\(store.saved.count))") { store.setSavedOnly(!store.savedOnly) }
                    .font(.subheadline.bold())
            }
            HStack {
                Image(systemName: "magnifyingglass").foregroundColor(.secondary)
                TextField("Search title, company, skills", text: Binding(
                    get: { store.query }, set: { store.setQuery($0) }
                ))
                .textInputAutocapitalization(.never).disableAutocorrection(true)
                if !store.query.isEmpty {
                    Button { store.setQuery("") } label: { Image(systemName: "xmark.circle.fill") }
                        .accessibilityLabel("Clear search")
                }
            }
            .padding(10).background(.white).cornerRadius(9)
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 7) {
                    ForEach(JobFilter.allCases, id: \.self) { filter in
                        Button { store.setFilter(filter) } label: {
                            Text(filter.rawValue).font(.caption.bold()).padding(.horizontal, 12).padding(.vertical, 8)
                                .background(store.filter == filter ? ink : Color.white)
                                .foregroundColor(store.filter == filter ? citrus : ink)
                                .clipShape(Capsule())
                        }.buttonStyle(.plain)
                            .accessibilityAddTraits(store.filter == filter ? .isSelected : [])
                    }
                }
            }
            Text("\(store.results.count) results").font(.caption).foregroundColor(.secondary)
            if store.results.isEmpty {
                VStack(alignment: .leading, spacing: 8) {
                    Text(store.savedOnly ? "No saved matches" : "No matching jobs").font(.headline)
                    Button("Clear search and filters") { store.clearSearch() }
                    if store.savedOnly { Button("Browse all jobs") { store.setSavedOnly(false) } }
                }.padding(14).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
            } else {
                ScrollView {
                    LazyVStack(spacing: 8) {
                        ForEach(store.results) { job in
                            HStack(alignment: .top, spacing: 10) {
                                Button { store.open(job.id) } label: {
                                    HStack(alignment: .top, spacing: 9) {
                                        Text(job.initials).font(.caption.bold()).frame(width: 34, height: 34)
                                            .background(citrus).foregroundColor(ink).cornerRadius(9)
                                        VStack(alignment: .leading, spacing: 4) {
                                            Text(job.name).font(.subheadline.bold()).foregroundColor(ink)
                                            Text(job.company).font(.caption).foregroundColor(.secondary)
                                            Text("\(job.location) · \(job.pay)").font(.caption2).foregroundColor(.secondary)
                                            Text("\(job.type) · \(job.posted)").font(.caption2).foregroundColor(ink)
                                        }
                                        Spacer(minLength: 0)
                                    }.contentShape(Rectangle())
                                }.buttonStyle(.plain)
                                Button { store.toggleSaved(job.id) } label: {
                                    Image(systemName: store.saved.contains(job.id) ? "bookmark.fill" : "bookmark")
                                        .font(.title3).frame(width: 32, height: 38)
                                }.buttonStyle(.plain)
                                    .accessibilityLabel(store.saved.contains(job.id) ? "Unsave \(job.name)" : "Save \(job.name)")
                            }
                            .padding(11).background(.white).cornerRadius(10)
                            .overlay(RoundedRectangle(cornerRadius: 10).stroke(split && store.selectedID == job.id ? ink : .clear, lineWidth: 2))
                        }
                    }.padding(2)
                }
            }
        }.padding(12).frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    private func detailPane(split: Bool) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            if !split {
                Button { store.back() } label: { Label("Back to results", systemImage: "chevron.left") }
                    .padding(12)
            }
            if let job = store.selectedJob {
                ScrollView {
                    VStack(alignment: .leading, spacing: 16) {
                        HStack(alignment: .center, spacing: 12) {
                            Text(job.initials).font(.title2.bold()).frame(width: 52, height: 52)
                                .background(citrus).foregroundColor(ink).cornerRadius(12)
                            VStack(alignment: .leading, spacing: 4) {
                                Text(job.company).font(.headline)
                                Text("\(job.location) · \(job.mode)").font(.subheadline).foregroundColor(.secondary)
                            }
                        }
                        Text(job.name).font(.title2.bold()).foregroundColor(ink)
                        Text("\(job.type) · \(job.pay) · \(job.duration)").font(.subheadline)
                        HStack {
                            Text("Apply by \(job.deadline)").font(.caption)
                            Spacer()
                            Text(job.posted).font(.caption).foregroundColor(.secondary)
                        }
                        ViewThatFits(in: .horizontal) {
                            HStack(spacing: 10) { applicationButton(job); saveButton(job) }
                            VStack(alignment: .leading, spacing: 10) { applicationButton(job); saveButton(job) }
                        }
                        if store.applied.contains(job.id) {
                            Label("Demo application submitted", systemImage: "checkmark.circle.fill")
                                .font(.caption.bold()).foregroundColor(ink)
                        }
                        Divider()
                        Text("About the role").font(.headline)
                        Text(job.about).font(.body)
                        Text("What you’ll do").font(.headline)
                        ForEach(job.tasks, id: \.self) { task in Label(task, systemImage: "checkmark") }
                        Text("Skills").font(.headline)
                        Text(job.skills.joined(separator: "  ·  ")).font(.subheadline)
                        Text("Fictional listing • no live employer data").font(.caption).foregroundColor(.secondary)
                    }.padding(18).frame(maxWidth: .infinity, alignment: .leading)
                }
            } else {
                VStack(spacing: 9) {
                    Image(systemName: "list.bullet.rectangle").font(.largeTitle)
                    Text("Choose a job").font(.headline)
                    Text("Matching listings will appear here.").font(.subheadline).foregroundColor(.secondary)
                }.frame(maxWidth: .infinity, maxHeight: .infinity)
            }
        }.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading).background(.white)
    }

    private func applicationButton(_ job: Job) -> some View {
        Button(store.applied.contains(job.id) ? "Applied (demo)" : "Apply (demo)") { pendingApplication = job.id }
            .font(.subheadline.bold()).padding(.horizontal, 18).padding(.vertical, 12)
            .foregroundColor(ink).background(citrus).cornerRadius(9)
            .disabled(store.applied.contains(job.id))
    }

    private func saveButton(_ job: Job) -> some View {
        Button { store.toggleSaved(job.id) } label: {
            Label(store.saved.contains(job.id) ? "Saved" : "Save", systemImage: store.saved.contains(job.id) ? "bookmark.fill" : "bookmark")
                .font(.subheadline.bold()).padding(11).background(paper).cornerRadius(9)
        }
    }
}
