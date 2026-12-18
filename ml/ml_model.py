from sklearn.ensemble import RandomForestClassifier


class WorkoutMLModel:

    def __init__(self):
        self.model = RandomForestClassifier(
            n_estimators=100,
            random_state=42
        )
        self.trained = False

    def train(self, training_data, labels):
        self.model.fit(training_data, labels)
        self.trained = True

    def predict(self, user_data):
        if not self.trained:
            raise RuntimeError("Model has not been trained")

        return self.model.predict(user_data).tolist()

    def get_status(self):
        return {
            "model": "RandomForestClassifier",
            "trained": self.trained
        }
