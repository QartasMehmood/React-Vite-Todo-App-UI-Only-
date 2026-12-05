import Header from "../../components/Header/index.jsx";
import TodoForm from "../../components/TodoForm/index.jsx";
import SearchBar from "../../components/SearchBar/index.jsx";
import FilterButtons from "../../components/FilterButtons/index.jsx";
import TodoCard from "../../components/TodoCard/index.jsx";
import Stats from "../../components/Stats/index.jsx";
import styles from "./index.module.css";

const todos = [
  {
    id: 1,
    title: "Finish the design assignment",
    description: "Review the layout and make the last spacing adjustments.",
    priority: "High",
    category: "Study",
    due: "Today · 2:00 PM",
    completed: false,
  },
  {
    id: 2,
    title: "Read a chapter",
    description: "Spend a little time with the book before dinner.",
    priority: "Medium",
    category: "Personal",
    due: "Today · 5:30 PM",
    completed: false,
  },
  {
    id: 3,
    title: "Reply to the project group",
    description: "Send the notes from yesterday's meeting.",
    priority: "Low",
    category: "Work",
    due: "Tomorrow",
    completed: false,
  },
  {
    id: 4,
    title: "Tidy up the desk",
    description: "A clear desk makes a nice start for tomorrow.",
    priority: "Low",
    category: "Home",
    due: "Done today",
    completed: true,
  },
];

function Home() {
  return (
    <div className={styles.page} id="top">
      <Header />
      <main className={styles.main}>
        <section className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>A FRESH START</p>
            <h1>
              Your day, in good order<span>.</span>
            </h1>
            <p className={styles.subtitle}>
              A little progress adds up. Choose what matters today.
            </p>
          </div>
          <div className={styles.weekBadge}>
            <span>✦</span> Make room for what matters
          </div>
        </section>

        <Stats />

        <div className={styles.workspace}>
          <aside className={styles.formColumn}>
            <TodoForm />
            <div className={styles.tip}>
              <span className={styles.tipIcon} aria-hidden="true">
                ✦
              </span>
              <div>
                <strong>A gentle reminder</strong>
                <p>You don’t have to do it all at once.</p>
              </div>
            </div>
          </aside>

          <section className={styles.taskSection} aria-labelledby="tasks-title">
            <div className={styles.listHeader}>
              <div>
                <p className={styles.eyebrow}>YOUR LIST</p>
                <h2 id="tasks-title">Tasks for today</h2>
              </div>
              <span className={styles.taskCount}>4 tasks</span>
            </div>
            <SearchBar />
            <div className={styles.filterRow}>
              <FilterButtons />
              <span className={styles.sortLabel}>Sample tasks</span>
            </div>
            <div className={styles.todoList}>
              {todos.map((todo) => (
                <TodoCard todo={todo} key={todo.id} />
              ))}
            </div>
            <p className={styles.listFooter}>
              You’re doing better than you think <span>✦</span>
            </p>
          </section>
        </div>
        <footer className={styles.footer}>
          DAYMARK <span>·</span> A quieter way to get things done
        </footer>
      </main>
    </div>
  );
}

export default Home;
