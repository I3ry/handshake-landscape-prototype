package dev.landscape.career

import android.app.Application
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.AndroidViewModel
import org.json.JSONArray
import org.json.JSONObject

private val Ink = Color(0xFF0A3B36)
private val Citrus = Color(0xFFD9FA5E)
private val Paper = Color(0xFFF5FAF0)
private val Pale = Color(0xFFE8EEE3)
private val Muted = Color(0xFF53645E)

class CareerViewModel(application: Application) : AndroidViewModel(application) {
    private val loaded = runCatching {
        val json = application.assets.open("jobs.json").bufferedReader().use { it.readText() }
        val array = JSONArray(json)
        List(array.length()) { jobFromJson(array.getJSONObject(it)) }
    }
    val loadError = loaded.isFailure
    var state by mutableStateOf(JobStore(loaded.getOrDefault(emptyList())))
        private set
    fun update(reduce: (JobStore) -> JobStore) { state = reduce(state) }
}

private fun jobFromJson(json: JSONObject): Job {
    fun list(key: String): List<String> = json.getJSONArray(key).let { a -> List(a.length()) { a.getString(it) } }
    return Job(
        id = json.getString("id"), name = json.getString("name"), company = json.getString("company"),
        initials = json.getString("initials"), location = json.getString("location"), mode = json.getString("mode"),
        type = json.getString("type"), pay = json.getString("pay"), duration = json.getString("duration"),
        deadline = json.getString("deadline"), skills = list("skills"), about = json.getString("about"),
        tasks = list("tasks"), role = json.getString("role"), posted = json.getString("posted"),
        collection = json.getBoolean("collection"), postedDays = json.getInt("postedDays")
    )
}

class MainActivity : ComponentActivity() {
    private val model: CareerViewModel by viewModels()
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MaterialTheme(colorScheme = lightColorScheme(
                primary = Ink, onPrimary = Color.White, secondary = Citrus, onSecondary = Ink,
                background = Paper, surface = Color.White, onSurface = Ink, onBackground = Ink
            )) {
                Surface(modifier = Modifier.fillMaxSize()) {
                    if (model.loadError) {
                        Box(Modifier.fillMaxSize().windowInsetsPadding(WindowInsets.safeDrawing).padding(24.dp), contentAlignment = Alignment.Center) {
                            Text("Prototype data unavailable. Rebuild with the bundled fictional jobs.json.")
                        }
                    } else {
                        CareerScreen(model.state, model::update)
                    }
                }
            }
        }
    }
}

@Composable
private fun CareerScreen(state: JobStore, update: ((JobStore) -> JobStore) -> Unit) {
    BoxWithConstraints(Modifier.fillMaxSize().background(Paper).windowInsetsPadding(WindowInsets.safeDrawing)) {
        val split = usesSplit(maxWidth.value, maxHeight.value)
        val compact = maxHeight < 450.dp
        val listWidth = (maxWidth * 0.4f).coerceIn(260.dp, 460.dp)
        Column(Modifier.fillMaxSize()) {
            Row(
                Modifier.fillMaxWidth().background(Ink).padding(horizontal = 14.dp, vertical = if (compact) 7.dp else 13.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(Modifier.weight(1f)) {
                    Text("Career workspace", color = Color.White, fontSize = if (compact) 17.sp else 20.sp, fontWeight = FontWeight.Bold)
                    Text("Handshake landscape challenge", color = Color.White, fontSize = 11.sp)
                }
                Column(Modifier.widthIn(max = 136.dp), horizontalAlignment = Alignment.End) {
                    Text("Prototype with made-up data", color = Citrus, fontSize = 11.sp, fontWeight = FontWeight.Bold, textAlign = androidx.compose.ui.text.style.TextAlign.End)
                    if (!compact) Text(if (split) "Landscape · two panes" else "Single pane", color = Color.White, fontSize = 10.sp)
                }
            }
            if (split) {
                Row(Modifier.weight(1f)) {
                    JobList(state, update, Modifier.width(listWidth).fillMaxHeight(), true, compact)
                    Box(Modifier.fillMaxHeight().width(1.dp).background(Pale))
                    JobDetail(state, update, Modifier.weight(1f).fillMaxHeight(), true)
                }
            } else if (state.showingDetail && state.selectedJob != null) {
                JobDetail(state, update, Modifier.weight(1f).fillMaxWidth(), false)
            } else {
                JobList(state, update, Modifier.weight(1f).fillMaxWidth(), false, compact)
            }
        }
        if (state.pendingApplication != null) {
            AlertDialog(
                onDismissRequest = { update { it.cancelApplication() } },
                title = { Text("Submit mock application?") },
                text = { Text("No information is sent to an employer. This is an in-memory demonstration.") },
                confirmButton = { TextButton(onClick = { update { it.confirmApplication() } }) { Text("Confirm demo application") } },
                dismissButton = { TextButton(onClick = { update { it.cancelApplication() } }) { Text("Cancel") } }
            )
        }
    }
}

@Composable
private fun JobList(state: JobStore, update: ((JobStore) -> JobStore) -> Unit, modifier: Modifier, split: Boolean, compact: Boolean) {
    Column(modifier.background(Paper).padding(horizontal = 10.dp, vertical = if (compact) 6.dp else 12.dp), verticalArrangement = Arrangement.spacedBy(if (compact) 3.dp else 8.dp)) {
        Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
            Text(if (state.savedOnly) "Saved jobs" else "Discover jobs", Modifier.weight(1f), fontWeight = FontWeight.Bold, fontSize = 18.sp)
            TextButton(onClick = { update { it.withSavedOnly(!it.savedOnly) } }) { Text(if (state.savedOnly) "All jobs" else "Saved (${state.saved.size})") }
        }
        OutlinedTextField(
            value = state.query, onValueChange = { query -> update { it.withQuery(query) } },
            placeholder = { Text("Search jobs, company, skills", fontSize = 12.sp) },
            singleLine = true, modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(10.dp),
            trailingIcon = if (state.query.isNotEmpty()) {
                { TextButton(onClick = { update { it.withQuery("") } }) { Text("Clear") } }
            } else null
        )
        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(5.dp)) {
            JobFilter.entries.forEach { filter ->
                FilterChip(selected = state.filter == filter, onClick = { update { it.withFilter(filter) } }, label = { Text(filter.label, fontSize = 11.sp) })
            }
        }
        Text("${state.results.size} results", fontSize = 12.sp, color = Muted)
        if (state.results.isEmpty()) {
            Text(if (state.savedOnly) "No saved matches" else "No matching jobs", fontWeight = FontWeight.Bold)
            TextButton(onClick = { update { it.clearSearch() } }) { Text("Clear search and filters") }
            if (state.savedOnly) TextButton(onClick = { update { it.withSavedOnly(false) } }) { Text("Browse all jobs") }
        } else {
            LazyColumn(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(7.dp)) {
                items(state.results, key = { it.id }) { job ->
                    val shape = RoundedCornerShape(10.dp)
                    Row(
                        Modifier.fillMaxWidth().background(Color.White, shape)
                            .border(if (split && job.id == state.selectedId) 2.dp else 1.dp,
                                if (split && job.id == state.selectedId) Ink else Pale, shape)
                            .padding(9.dp),
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                        verticalAlignment = Alignment.Top
                    ) {
                        Row(
                            Modifier.weight(1f).clickable { update { it.open(job.id) } }.padding(vertical = 4.dp),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Initials(job.initials, 34)
                            Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                                Text(job.name, fontSize = 14.sp, fontWeight = FontWeight.Bold)
                                Text(job.company, fontSize = 12.sp, color = Muted)
                                Text("${job.location} · ${job.pay}", fontSize = 11.sp, color = Muted)
                                Text("${job.type} · ${job.posted}", fontSize = 11.sp)
                            }
                        }
                        TextButton(onClick = { update { it.toggleSaved(job.id) } }, contentPadding = PaddingValues(horizontal = 6.dp)) {
                            Text(if (job.id in state.saved) "Saved" else "Save", fontSize = 11.sp)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun Initials(value: String, size: Int) {
    Box(Modifier.size(size.dp).background(Citrus, RoundedCornerShape(9.dp)), contentAlignment = Alignment.Center) {
        Text(value, color = Ink, fontSize = if (size > 40) 18.sp else 12.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
private fun JobDetail(state: JobStore, update: ((JobStore) -> JobStore) -> Unit, modifier: Modifier, split: Boolean) {
    Column(modifier.background(Color.White)) {
        if (!split) TextButton(onClick = { update { it.back() } }, modifier = Modifier.padding(horizontal = 10.dp)) { Text("‹ Back to results") }
        val job = state.selectedJob
        if (job == null) {
            Box(Modifier.fillMaxSize().padding(20.dp), contentAlignment = Alignment.Center) { Text("Choose a job to review") }
        } else {
            Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(16.dp), verticalArrangement = Arrangement.spacedBy(13.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Initials(job.initials, 52)
                    Column {
                        Text(job.company, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                        Text("${job.location} · ${job.mode}", color = Muted, fontSize = 13.sp)
                    }
                }
                Text(job.name, fontWeight = FontWeight.Bold, fontSize = 23.sp, lineHeight = 27.sp)
                Text(listOf(job.type, job.pay, job.duration).distinct().joinToString(" · "), fontSize = 13.sp)
                Text("Apply by ${job.deadline} · ${job.posted}", color = Muted, fontSize = 12.sp)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                    Button(onClick = { update { it.requestApplication(job.id) } }, enabled = job.id !in state.applied, colors = ButtonDefaults.buttonColors(containerColor = Citrus, contentColor = Ink), shape = RoundedCornerShape(9.dp)) {
                        Text(if (job.id in state.applied) "Applied (demo)" else "Apply (demo)", fontWeight = FontWeight.Bold)
                    }
                    OutlinedButton(onClick = { update { it.toggleSaved(job.id) } }, shape = RoundedCornerShape(9.dp)) { Text(if (job.id in state.saved) "Saved" else "Save") }
                }
                if (job.id in state.applied) Text("✓ Demo application submitted", fontWeight = FontWeight.Bold, color = Ink)
                HorizontalDivider(color = Pale)
                Text("About the role", fontWeight = FontWeight.Bold, fontSize = 17.sp)
                Text(job.about, color = Ink, lineHeight = 21.sp)
                Text("What you’ll do", fontWeight = FontWeight.Bold, fontSize = 17.sp)
                job.tasks.forEach { Text("• $it", color = Ink, lineHeight = 20.sp) }
                Text("Skills", fontWeight = FontWeight.Bold, fontSize = 17.sp)
                Text(job.skills.joinToString(" · "), color = Muted)
                Text("Fictional listing · no live employer data", color = Muted, fontSize = 11.sp)
            }
        }
    }
}
