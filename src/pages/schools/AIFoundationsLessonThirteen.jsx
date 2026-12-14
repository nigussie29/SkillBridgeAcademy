import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { getAiLessonProgress, saveAiLessonProgress } from "../../services/aiLessonProgress.js";
import CodingAndLumineryLab from "../../components/learning/CodingAndLumineryLab.jsx";

import MathematicalDeepDive from "../../components/learning/MathematicalDeepDive.jsx";
import RelatedLibraryResources from "../../components/learning/RelatedLibraryResources.jsx";

const lessonId = "ai-foundations-m1-l13";
const results = [
  { k: 1, accuracy: 94.2 }, { k: 3, accuracy: 95.8 }, { k: 5, accuracy: 95.0 },
  { k: 9, accuracy: 95.0 }, { k: 15, accuracy: 89.2 },
];
const species = ["Setosa", "Versicolor", "Virginica"];
const matrix = [[10, 0, 0], [0, 9, 1], [0, 2, 8]];
const questions = [
  { prompt: "Which candidate had the highest mean validation accuracy?", options: ["k = 3", "k = 15", "k = 1"], correct: 0, why: "The training-only mean for k = 3 was 95.8%." },
  { prompt: "How many final test flowers did the classifier label correctly?", options: ["30", "27", "10"], correct: 1, why: "Add the confusion matrix diagonal: 10 + 9 + 8 = 27." },
  { prompt: "What was Virginica recall?", options: ["90%", "33.3%", "80%"], correct: 2, why: "Eight of the ten actual Virginica flowers were labeled correctly." },
  { prompt: "Which results should determine k?", options: ["Final test accuracy", "Training-only cross-validation scores", "Baseline test accuracy"], correct: 1, why: "Choose k before using the final test partition." },
];
const python = `from sklearn.datasets import load_iris
from sklearn.dummy import DummyClassifier
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import GridSearchCV, StratifiedKFold, train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

iris = load_iris()
features = iris.data[:, [0, 2]]
labels = iris.target
x_train, x_test, y_train, y_test = train_test_split(
    features, labels, test_size=0.2, random_state=42, stratify=labels
)
baseline = DummyClassifier(strategy="most_frequent").fit(x_train, y_train)
pipeline = make_pipeline(StandardScaler(), KNeighborsClassifier())
folds = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
search = GridSearchCV(
    pipeline,
    {"kneighborsclassifier__n_neighbors": [1, 3, 5, 9, 15]},
    cv=folds,
    scoring="accuracy",
)
search.fit(x_train, y_train)
predictions = search.predict(x_test)
baseline_accuracy = baseline.score(x_test, y_test)
model_accuracy = accuracy_score(y_test, predictions)
print("Selected k:", search.best_params_["kneighborsclassifier__n_neighbors"])
print(f"Mean validation accuracy: {search.best_score_:.3f}")
print(f"Baseline test accuracy: {baseline_accuracy:.3f}")
print(f"Model test accuracy: {model_accuracy:.3f}")
print(confusion_matrix(y_test, predictions))

for k, mean in zip(
    search.cv_results_["param_kneighborsclassifier__n_neighbors"],
    search.cv_results_["mean_test_score"],
):
    print(f"k={k}: mean validation accuracy={mean:.3f}")`;

export default function AIFoundationsLessonThirteen() {
  const { user, loading: authLoading } = useAuth();
  return <LessonThirteen key={user?.id ?? "guest"} userId={user?.id} authLoading={authLoading} />;
}

function LessonThirteen({ userId, authLoading }) {
  const [progress, setProgress] = useState(null);
  useEffect(() => {
    let live = true;
    setProgress(null);
    if (userId) {
      getAiLessonProgress(userId, lessonId)
        .then(result => { if (live) setProgress({ userId, result }); })
        .catch(() => { if (live) setProgress({ userId, error: true }); });
    }
    return () => { live = false; };
  }, [userId]);
  const currentProgress = progress?.userId === userId ? progress : null;
  const [selectedK, setSelectedK] = useState(3);
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [saveStatus, setSaveStatus] = useState("idle");
  const complete = questions.every((_, i) => answers[i] !== undefined);
  const score = questions.reduce((n, q, i) => n + (answers[i] === q.correct ? 1 : 0), 0);
  const canSave = userId && checked && complete && currentProgress
    && saveStatus !== "saving" && saveStatus !== "saved";

  async function saveResult() {
    if (!canSave) return;
    setSaveStatus("saving");
    try {
      const result = await saveAiLessonProgress(userId, score, questions.length, lessonId);
      setProgress({ userId, result });
      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
    }
  }

  return (
    <main className="academy-modern min-h-screen bg-slate-50 pb-20 text-slate-800">
      <div className="mx-auto max-w-5xl space-y-8 px-5 py-10">
        <nav aria-label="Course navigation" className="text-sm font-semibold text-indigo-700">
          <Link to="/schools/artificial-intelligence/ai-foundations">AI Foundations</Link> / Module 1 / Lesson 13
        </nav>
        <header className="rounded-3xl bg-indigo-950 p-8 text-white">
          <p className="text-sm font-bold uppercase tracking-widest text-cyan-200">KingNigUs Academy · Mathematics × AI × Robotics</p>
          <h1 className="mt-3 text-3xl font-black md:text-5xl">Iris Model Evaluation Project</h1>
          <p className="mt-4 leading-8 text-indigo-100">Compare a nearest-neighbor classifier with a simple baseline and explain how well it performs on unseen flowers.</p>
        </header>
        <section className="academy-lesson-section space-y-5 p-7" aria-labelledby="accuracy-title">
          <h2 id="accuracy-title" className="text-2xl font-black">Mean validation accuracy by k</h2>
          <p>Five stratified folds from the 120 training flowers determine these scores. Choose a bar to inspect its result.</p>
          <div role="group" aria-label="Choose a k value" className="space-y-2">
            {results.map(({ k, accuracy }) => (
              <button key={k} type="button" aria-pressed={k === selectedK} onClick={() => setSelectedK(k)}
                className="grid w-full grid-cols-[3rem_1fr_4rem] items-center gap-2 rounded-lg p-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
                <span>k = {k}</span>
                <span aria-hidden="true" className="h-5 rounded bg-slate-100">
                  <span className={`block h-full rounded ${k === selectedK ? "bg-indigo-800" : "bg-indigo-400"}`} style={{ width: `${accuracy}%` }} />
                </span>
                <span className="text-right">{accuracy.toFixed(1)}%</span>
              </button>
            ))}
          </div>
          <p role="status">k = {selectedK} reached {results.find(result => result.k === selectedK).accuracy.toFixed(1)}% mean validation accuracy.</p>
        </section>
        <section className="academy-lesson-section space-y-3 p-7">
          <h2 className="text-2xl font-black">Final test results</h2>
          <p>On 30 held-out flowers, the selected model correctly labeled 27 (90.0%). The baseline correctly labeled 10 (33.3%).</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <caption className="py-2 text-left font-semibold">Confusion matrix for k = 3</caption>
              <thead>
                <tr>
                  <th scope="col" className="p-2">Actual / predicted</th>
                  {species.map(name => <th key={name} scope="col" className="p-2">{name}</th>)}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row, index) => (
                  <tr key={species[index]} className="border-t border-slate-200">
                    <th scope="row" className="p-2">{species[index]}</th>
                    {row.map((count, column) => <td key={species[column]} className="p-2">{count}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <MathematicalDeepDive
          title="Interpret the held-out confusion matrix"
          introduction="For the selected k = 3, rows represent actual flowers and columns represent predicted flowers. The class order is Setosa, Versicolor, Virginica."
          examples={[
            { title: "Accuracy above baseline", question: "How much better did the model perform than the baseline?", formula: "(27 − 10) ÷ 30 × 100", steps: ["Add the diagonal entries (10 + 9 + 8) to find 27 correct predictions.", "The majority-class baseline correctly classified 10 flowers."], answer: "56.7 percentage points." },
            { title: "Virginica recall", question: "How often did the model identify an actual Virginica flower?", formula: "8 ÷ (0 + 2 + 8)", steps: ["Use the actual Virginica row.", "Divide the eight correct labels by ten actual flowers."], answer: "80% recall." },
          ]}
        />
        <CodingAndLumineryLab
          title="Reproduce the Iris comparison"
          introduction="Run the script in Python 3 with scikit-learn. It selects k using training-only validation and evaluates the final model on 30 held-out flowers."
          code={python}
          expectedOutput="With scikit-learn 1.8.0, the script selects k = 3, scores 33.3% for the baseline, and scores 90.0% for the model on the final test set."
          challenges={["Graph the five mean validation accuracies.", "Label all rows and columns of your confusion matrix and compute Virginica recall."]}
          hints={["Use the cross-validation results for the graph.", "Look along the actual Virginica row to count how many were misclassified."]}
          reflection="How would you hold out an entire room when evaluating a robot obstacle sensor?"
        />
        <RelatedLibraryResources title="Continue studying model evaluation"
          resources={[{ topic: "Knowledge Library", title: "Data & AI Library", why: "Review evaluation metrics and reproducible analysis.", path: "/library/data-ai" }]} />
        <section className="academy-lesson-section space-y-3 p-7">
          <h2 className="text-2xl font-black">Portfolio assignment</h2>
          <p>Submit a Python script and a one-page report with a validation graph, labeled confusion matrix, baseline comparison, and one limitation.</p>
          <p>Your project passes when it reproduces both test accuracies, graphs training-only validation means, calculates Virginica recall correctly, and explains the limits of a 30-flower test set.</p>
        </section>
        <section className="academy-lesson-section space-y-5 p-7">
          <h2 className="text-2xl font-black">Knowledge check</h2>
          <div className="rounded-xl border border-slate-200 p-4" aria-live="polite">
            {authLoading ? "Checking account…" : !userId ? "Sign in to view account progress." : !currentProgress ? "Loading account progress…" : currentProgress.error ? "Could not load saved Lesson 13 progress." : currentProgress.result ? `Previously saved: ${currentProgress.result.score}/${currentProgress.result.total_questions}` : "No saved Lesson 13 result."}
          </div>
          <p>Answer all four questions and check your reasoning. Three correct answers meet the knowledge-check target.</p>
          {questions.map((q, i) => <fieldset key={i} disabled={saveStatus === "saving"} className="space-y-3 border-b border-slate-200 pb-5">
            <legend className="font-bold">{i + 1}. {q.prompt}</legend>
            {q.options.map((option, j) => <label key={j} className="flex cursor-pointer gap-3 rounded-xl border p-3">
              <input type="radio" name={`iris-project-question-${i}`} checked={answers[i] === j}
                onChange={() => { setAnswers(old => ({ ...old, [i]: j })); setChecked(false); setSaveStatus("idle"); }} />
              <span>{option}</span>
            </label>)}
            {checked && <p role="status" className="text-sm font-semibold">{answers[i] === q.correct ? "Correct. " : "Review. "}{q.why}</p>}
          </fieldset>)}
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled={!complete || saveStatus === "saving"} onClick={() => setChecked(true)}
              className="rounded-xl bg-indigo-700 px-5 py-3 font-bold text-white disabled:opacity-40">Check answers</button>
            <button type="button" disabled={saveStatus === "saving"} onClick={() => { setAnswers({}); setChecked(false); setSaveStatus("idle"); }}
              className="rounded-xl border border-indigo-300 px-5 py-3 font-bold text-indigo-800">Try again</button>
          </div>
          {checked && <p role="status" className="font-bold">Score: {score}/4 — {score >= 3 ? "Knowledge-check target met" : "Review and retry"}.</p>}
          {userId ? (
            <button type="button" disabled={!canSave} onClick={saveResult}
              className="rounded-xl bg-indigo-700 px-5 py-3 font-bold text-white disabled:opacity-40">
              {saveStatus === "saving" ? "Saving…" : saveStatus === "saved" ? "Saved" : "Save lesson result"}
            </button>
          ) : !authLoading && <Link to="/login" className="font-bold text-indigo-700 underline">Sign in to save</Link>}
          {saveStatus === "saved" && <p role="status">Saved to your account.</p>}
          {saveStatus === "error" && <p role="alert">Could not save your result. Try saving again.</p>}
        </section>
        <Link to="/schools/artificial-intelligence/ai-foundations/module-1/lesson-12" className="inline-block font-bold text-indigo-700 underline">Return to Lesson 12</Link>
      </div>
    </main>
  );
}
