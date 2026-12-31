package dev.landscape.career

import org.junit.Assert.*
import org.junit.Test

class JobStoreTest {
    private fun job(id: String, type: String, mode: String, name: String) = Job(
        id, name, "Example company", "EC", "Chicago", mode, type, "$25/hr", "Summer", "Jan 30",
        listOf("Python"), "Fictional role", listOf("Test code"), "Engineering", "Today", false, 0
    )
    private val jobs = listOf(job("1", "Internship", "Hybrid", "Software Intern"), job("2", "Full-time", "Remote", "Backend Engineer"))

    @Test fun searchAndFilter() {
        val state = JobStore(jobs).withQuery("python").withFilter(JobFilter.REMOTE)
        assertEquals(listOf("2"), state.results.map { it.id })
        assertTrue(state.withQuery("nonexistent").results.isEmpty())
    }

    @Test fun orientationDoesNotMutateSession() {
        val state = JobStore(jobs).withFilter(JobFilter.REMOTE).open("2").toggleSaved("2").requestApplication("2").confirmApplication()
        assertFalse(usesSplit(390f, 844f))
        assertTrue(usesSplit(844f, 390f))
        assertTrue(usesSplit(1024f, 768f))
        assertFalse(usesSplit(500f, 400f))
        assertEquals("2", state.selectedId)
        assertTrue("2" in state.saved)
        assertTrue("2" in state.applied)
        assertEquals(JobFilter.REMOTE, state.filter)
    }

    @Test fun cancelAndEmptySaved() {
        val state = JobStore(jobs).requestApplication("1").cancelApplication().toggleSaved("1").withSavedOnly(true).open("1").toggleSaved("1")
        assertTrue(state.applied.isEmpty())
        assertTrue(state.results.isEmpty())
        assertNull(state.selectedId)
        assertFalse(state.showingDetail)
    }
}
