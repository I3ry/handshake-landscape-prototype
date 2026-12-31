package dev.landscape.career

data class Job(
    val id: String, val name: String, val company: String, val initials: String,
    val location: String, val mode: String, val type: String, val pay: String,
    val duration: String, val deadline: String, val skills: List<String>,
    val about: String, val tasks: List<String>, val role: String, val posted: String,
    val collection: Boolean, val postedDays: Int
)

enum class JobFilter(val label: String) {
    ALL("All"), INTERNSHIP("Internships"), FULL_TIME("Full-time"), REMOTE("Remote")
}

/** Immutable session state. Presentation changes never reset the data. */
data class JobStore(
    val jobs: List<Job>,
    val query: String = "",
    val filter: JobFilter = JobFilter.ALL,
    val savedOnly: Boolean = false,
    val saved: Set<String> = emptySet(),
    val applied: Set<String> = emptySet(),
    val selectedId: String? = jobs.firstOrNull()?.id,
    val showingDetail: Boolean = false,
    val pendingApplication: String? = null
) {
    val results: List<Job>
        get() {
            val terms = query.trim().lowercase().split(Regex("\\s+")).filter { it.isNotBlank() }
            return jobs.filter { job ->
                val matchesType = when (filter) {
                    JobFilter.ALL -> true
                    JobFilter.INTERNSHIP -> job.type == "Internship"
                    JobFilter.FULL_TIME -> job.type == "Full-time"
                    JobFilter.REMOTE -> job.mode == "Remote"
                }
                val text = (listOf(job.name, job.company, job.location, job.mode, job.type, job.role) + job.skills)
                    .joinToString(" ").lowercase()
                (!savedOnly || job.id in saved) && matchesType && terms.all { text.contains(it) }
            }
        }
    val selectedJob: Job? get() = results.firstOrNull { it.id == selectedId }

    fun withQuery(value: String) = copy(query = value).reconcile()
    fun withFilter(value: JobFilter) = copy(filter = value).reconcile()
    fun withSavedOnly(value: Boolean) = copy(savedOnly = value, showingDetail = false).reconcile()
    fun clearSearch() = copy(query = "", filter = JobFilter.ALL).reconcile()
    fun open(id: String) = if (results.any { it.id == id }) copy(selectedId = id, showingDetail = true) else this
    fun back() = copy(showingDetail = false)
    fun toggleSaved(id: String): JobStore = if (jobs.none { it.id == id }) this
        else copy(saved = if (id in saved) saved - id else saved + id).reconcile()
    fun requestApplication(id: String) = if (jobs.any { it.id == id } && id !in applied)
        copy(pendingApplication = id) else this
    fun cancelApplication() = copy(pendingApplication = null)
    fun confirmApplication() = pendingApplication?.let { copy(applied = applied + it, pendingApplication = null) } ?: this
    private fun reconcile(): JobStore = if (results.any { it.id == selectedId }) this
        else copy(selectedId = results.firstOrNull()?.id, showingDetail = false)
}

fun usesSplit(widthDp: Float, heightDp: Float): Boolean = widthDp >= 600f && widthDp > heightDp
