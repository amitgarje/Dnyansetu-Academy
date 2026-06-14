package com.dnyansetu.backend.dto;

import java.util.List;

public class TestSubmissionDTO {

    public static class Answer {
        private Integer questionId;
        private String chosenAnswer;

        // Getters and Setters
        public Integer getQuestionId() {
            return questionId;
        }

        public void setQuestionId(Integer questionId) {
            this.questionId = questionId;
        }

        public String getChosenAnswer() {
            return chosenAnswer;
        }

        public void setChosenAnswer(String chosenAnswer) {
            this.chosenAnswer = chosenAnswer;
        }
    }

    private List<Answer> answers;

    public List<Answer> getAnswers() {
        return answers;
    }

    public void setAnswers(List<Answer> answers) {
        this.answers = answers;
    }
}
