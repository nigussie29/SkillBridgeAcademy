# AI Foundations Lesson 13 — Iris Model Evaluation Project

## Learning goal

Build a classifier and defend its performance against a simple baseline. Use this project to apply the mathematics, nearest-neighbor models, confusion matrices, and cross-validation from Lessons 8–12.

## Portfolio assignment

Submit a Python script and a one-page evaluation report. The report must include a graph of mean validation accuracy for the candidate k values, a labeled held-out confusion matrix, a comparison with the baseline, and one limitation. Use the same two Iris measurements as Lesson 12, sepal length and petal length.

## Python lab

Run with Python 3 and scikit-learn. Use the held-out partition once for the final comparison after model selection.

```python
from sklearn.datasets import load_iris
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
    print(f"k={k}: mean validation accuracy={mean:.3f}")
```

The core lab was verified with scikit-learn 1.8.0. It selected k = 3, obtained a mean cross-validation accuracy of 0.958, and scored 0.900 on the final test set. The majority-class baseline scored 0.333.

## Worked mathematics

| Actual / predicted | Setosa | Versicolor | Virginica |
| --- | ---: | ---: | ---: |
| Setosa | 10 | 0 | 0 |
| Versicolor | 0 | 9 | 1 |
| Virginica | 0 | 2 | 8 |

The diagonal gives 27 correct predictions out of 30. The baseline correctly predicted 10 out of 30. The improvement is (27 − 10) ÷ 30 × 100 ≈ 56.7 percentage points. Virginica recall is 8 ÷ 10 = 80%. Rows are actual classes and columns are predictions.

## Interactive graph and Luminery guidance

Show a bar for each candidate k using training-only validation means. When a learner selects a bar, display its k and mean. Keep the final comparison in a separate fixed panel. Use keyboard controls and show the numeric values alongside the plot.

1. Which data can change your choice of k?
2. Which classes cause every error in the final confusion matrix?
3. For a robot obstacle sensor, how would you hold out a room so repeated readings from that room cannot influence tuning?

## Pass/fail check

Pass when the script reproduces the baseline and final accuracy, the graph uses the training-only validation means, the report correctly computes Virginica recall, and the learner explains why one 30-example test set is limited evidence. Show which criteria require revision when the project falls short.

The interactive page and four-question assessment are implemented. Verify the preview interaction and account persistence before publication.
