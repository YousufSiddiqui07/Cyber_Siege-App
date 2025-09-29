import React, { Component } from 'react';
import { Text, View, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

export default class App extends Component {
  state = {
    currentQuestionIndex: 0,
    score: 0,
    showMainPage: true,
    showTriviaPage: false,
    showResultPage: false,
    isAnswerCorrect: null,
    quizFinished: false,
    quizQuestions: [],
  };

  questions = [
    { question: "What does the acronym 'VPN' stand for in cybersecurity?", options: ["Virtual Protection Network", "Virtual Private Network", "Verified Personal Network", "Virtual Proxy Node"], correctAnswer: 1 },
    { question: "Which type of malware demands payment to restore access to files or systems?", options: ["Spyware", "Trojan", "Ransomware", "Adware"], correctAnswer: 2 },
    { question: "What is the main purpose of a firewall in a computer network?", options: ["To speed up internet", "To block unauthorized access", "To store passwords", "To optimize RAM"], correctAnswer: 1 },
    { question: "What kind of attack involves overwhelming a server with traffic to make it unavailable?", options: ["Phishing", "Brute force", "DDoS", "Keylogging"], correctAnswer: 2 },
    { question: "What is social engineering in cybersecurity?", options: ["Using AI to crack passwords", "Manipulating people to gain confidential info", "Monitoring traffic with tools", "Creating fake websites"], correctAnswer: 1 },
    { question: "Which protocol is used to securely browse websites?", options: ["HTTP", "FTP", "SMTP", "HTTPS"], correctAnswer: 3 },
    { question: "What is a zero-day vulnerability?", options: ["An outdated patch", "A flaw that is known and already fixed", "A newly discovered flaw with no patch", "An antivirus update"], correctAnswer: 2 },
    { question: "Which of the following is a strong password example?", options: ["password123", "letmein", "P@ssw0rd!2025", "123456"], correctAnswer: 2 },
    { question: "Two-factor authentication (2FA) enhances security by:", options: ["Allowing password reuse", "Removing the need for passwords", "Using two forms of verification", "Encrypting messages"], correctAnswer: 2 },
    { question: "What is phishing?", options: ["Scanning a system for vulnerabilities", "Gaining access through backdoors", "Tricking users into revealing personal info", "Encrypting files without consent"], correctAnswer: 2 },
    { question: "What does 'CIA' stand for in cybersecurity?", options: ["Cybersecurity Intelligence Agency", "Control, Integrity, Access", "Confidentiality, Integrity, Availability", "Centralized Information Access"], correctAnswer: 2 },
    { question: "Which of the following is *not* an example of multi-factor authentication?", options: ["Password and SMS code", "Fingerprint and retina scan", "PIN and security question", "Username and password"], correctAnswer: 3 },
    { question: "A keylogger is a type of:", options: ["Firewall", "Rootkit", "Monitoring software", "Spyware"], correctAnswer: 3 },
    { question: "What is the best practice for software updates?", options: ["Disable them", "Postpone them", "Ignore unless prompted", "Apply them regularly and promptly"], correctAnswer: 3 },
    { question: "Which organization is responsible for issuing CVEs (Common Vulnerabilities and Exposures)?", options: ["FBI", "NIST", "NSA", "ISO"], correctAnswer: 1 }
  ];

  startQuiz = () => {
    const shuffled = [...this.questions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);
    this.setState({
      quizQuestions: selected,
      showMainPage: false,
      showTriviaPage: true,
      currentQuestionIndex: 0,
      score: 0,
      showResultPage: false,
      quizFinished: false,
    });
  };

  answerChoice = (index) => {
    const { currentQuestionIndex, score, quizQuestions } = this.state;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const isCorrect = index === currentQuestion.correctAnswer;
    this.setState({
      isAnswerCorrect: isCorrect,
      score: isCorrect ? score + 1 : score,
      showTriviaPage: false,
      showResultPage: true,
    });
  };

  nextQuestion = () => {
    const nextIndex = this.state.currentQuestionIndex + 1;
    if (nextIndex < this.state.quizQuestions.length) {
      this.setState({
        currentQuestionIndex: nextIndex,
        showTriviaPage: true,
        showResultPage: false,
        isAnswerCorrect: null,
      });
    } else {
      this.setState({
        showTriviaPage: false,
        showResultPage: true,
        quizFinished: true,
      });
    }
  };

  render() {
    const { currentQuestionIndex, showMainPage, showTriviaPage, showResultPage, isAnswerCorrect, score, quizFinished, quizQuestions } = this.state;
    const currentQuestion = quizQuestions[currentQuestionIndex];

    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.title}>Cyber Siege</Text>

        {showMainPage && (
          <View style={styles.card}>
            <Text style={styles.instructions}>Ready to test your cybersecurity knowledge?</Text>
            <TouchableOpacity style={styles.button} onPress={this.startQuiz}>
              <Text style={styles.buttonText}>Start Quiz</Text>
            </TouchableOpacity>
          </View>
        )}

        {showTriviaPage && currentQuestion && (
          <View style={styles.card}>
            <Text style={styles.question}>{currentQuestion.question}</Text>
            {currentQuestion.options.map((option, idx) => (
              <TouchableOpacity key={idx} style={styles.answerButton} onPress={() => this.answerChoice(idx)}>
                <Text style={styles.answerText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {showResultPage && !quizFinished && (
          <View style={styles.card}>
            <Text style={[styles.resultText, { color: isAnswerCorrect ? 'green' : 'red' }]}>
              {isAnswerCorrect ? "✅ Correct!" : "❌ Incorrect!"}
            </Text>
            <Text style={styles.instructions}>Score: {score}</Text>
            <TouchableOpacity style={styles.button} onPress={this.nextQuestion}>
              <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>
          </View>
        )}

        {showResultPage && quizFinished && (
          <View style={styles.card}>
            <Text style={styles.instructions}>🎉 Quiz Finished!</Text>
            <Text style={styles.instructions}>Final Score: {score}/{quizQuestions.length}</Text>
            <TouchableOpacity style={styles.button} onPress={this.startQuiz}>
              <Text style={styles.buttonText}>Restart</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F24',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#1E2749',
    padding: 20,
    borderRadius: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 5,
  },
  question: {
    fontSize: 20,
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  instructions: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
  },
  resultText: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  answerButton: {
    backgroundColor: '#334973',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginTop: 10,
  },
  answerText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
  },
});
