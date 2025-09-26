import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Save, FileText, Copy } from "lucide-react";

interface Question {
  id: string;
  type: 'multiple-choice' | 'short-answer' | 'essay' | 'true-false';
  question: string;
  options?: string[];
  correctAnswer?: string;
  marks: number;
}

export default function PaperCreationPage() {
  const [paperTitle, setPaperTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [grade, setGrade] = useState("");
  const [duration, setDuration] = useState("");
  const [totalMarks, setTotalMarks] = useState("");
  const [instructions, setInstructions] = useState("");
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<Partial<Question>>({
    type: 'multiple-choice',
    question: '',
    marks: 1
  });

  const addQuestion = () => {
    if (!currentQuestion.question) return;
    
    const newQuestion: Question = {
      id: Date.now().toString(),
      type: currentQuestion.type as Question['type'],
      question: currentQuestion.question,
      options: currentQuestion.options || [],
      correctAnswer: currentQuestion.correctAnswer,
      marks: currentQuestion.marks || 1
    };
    
    setQuestions(prev => [...prev, newQuestion]);
    setCurrentQuestion({
      type: 'multiple-choice',
      question: '',
      marks: 1
    });
    console.log('Question added:', newQuestion);
  };

  const removeQuestion = (questionId: string) => {
    setQuestions(prev => prev.filter(q => q.id !== questionId));
    console.log('Question removed:', questionId);
  };

  const handleSavePaper = () => {
    const paperData = {
      title: paperTitle,
      subject,
      grade,
      duration,
      totalMarks,
      instructions,
      questions
    };
    console.log('Saving paper:', paperData);
  };

  const getQuestionTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'multiple-choice': 'bg-blue-100 text-blue-800',
      'short-answer': 'bg-green-100 text-green-800',
      'essay': 'bg-purple-100 text-purple-800',
      'true-false': 'bg-orange-100 text-orange-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const calculatedTotalMarks = questions.reduce((total, q) => total + q.marks, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Paper Creation</h1>
          <p className="text-muted-foreground">Create exam papers and assignments</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" data-testid="button-preview-paper">
            <FileText className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button onClick={handleSavePaper} data-testid="button-save-paper">
            <Save className="h-4 w-4 mr-2" />
            Save Paper
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Paper Details */}
        <Card>
          <CardHeader>
            <CardTitle>Paper Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="paperTitle">Paper Title *</Label>
              <Input
                id="paperTitle"
                value={paperTitle}
                onChange={(e) => setPaperTitle(e.target.value)}
                placeholder="e.g., Mid-term Mathematics Exam"
                data-testid="input-paper-title"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject *</Label>
                <Select value={subject} onValueChange={setSubject}>
                  <SelectTrigger data-testid="select-paper-subject">
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Physics">Physics</SelectItem>
                    <SelectItem value="Chemistry">Chemistry</SelectItem>
                    <SelectItem value="Biology">Biology</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="History">History</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="grade">Grade *</Label>
                <Select value={grade} onValueChange={setGrade}>
                  <SelectTrigger data-testid="select-paper-grade">
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Grade 9">Grade 9</SelectItem>
                    <SelectItem value="Grade 10">Grade 10</SelectItem>
                    <SelectItem value="Grade 11">Grade 11</SelectItem>
                    <SelectItem value="Grade 12">Grade 12</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="90"
                  data-testid="input-paper-duration"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="totalMarks">Total Marks</Label>
                <Input
                  id="totalMarks"
                  type="number"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(e.target.value)}
                  placeholder={calculatedTotalMarks.toString()}
                  data-testid="input-paper-total-marks"
                />
                <p className="text-xs text-muted-foreground">
                  Calculated: {calculatedTotalMarks} marks
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea
                id="instructions"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Enter exam instructions..."
                data-testid="input-paper-instructions"
              />
            </div>
          </CardContent>
        </Card>

        {/* Add Question */}
        <Card>
          <CardHeader>
            <CardTitle>Add Question</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="questionType">Question Type</Label>
              <Select 
                value={currentQuestion.type} 
                onValueChange={(value) => setCurrentQuestion(prev => ({ ...prev, type: value as Question['type'] }))}
              >
                <SelectTrigger data-testid="select-question-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                  <SelectItem value="short-answer">Short Answer</SelectItem>
                  <SelectItem value="essay">Essay</SelectItem>
                  <SelectItem value="true-false">True/False</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="questionText">Question *</Label>
              <Textarea
                id="questionText"
                value={currentQuestion.question}
                onChange={(e) => setCurrentQuestion(prev => ({ ...prev, question: e.target.value }))}
                placeholder="Enter your question..."
                data-testid="input-question-text"
              />
            </div>

            {currentQuestion.type === 'multiple-choice' && (
              <div className="space-y-2">
                <Label>Options</Label>
                {[0, 1, 2, 3].map((index) => (
                  <Input
                    key={index}
                    placeholder={`Option ${String.fromCharCode(65 + index)}`}
                    value={currentQuestion.options?.[index] || ''}
                    onChange={(e) => {
                      const newOptions = [...(currentQuestion.options || ['', '', '', ''])];
                      newOptions[index] = e.target.value;
                      setCurrentQuestion(prev => ({ ...prev, options: newOptions }));
                    }}
                    data-testid={`input-option-${index}`}
                  />
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="marks">Marks</Label>
                <Input
                  id="marks"
                  type="number"
                  value={currentQuestion.marks}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, marks: parseInt(e.target.value) || 1 }))}
                  min="1"
                  data-testid="input-question-marks"
                />
              </div>
              
              {currentQuestion.type !== 'essay' && (
                <div className="space-y-2">
                  <Label htmlFor="correctAnswer">Correct Answer</Label>
                  <Input
                    id="correctAnswer"
                    value={currentQuestion.correctAnswer || ''}
                    onChange={(e) => setCurrentQuestion(prev => ({ ...prev, correctAnswer: e.target.value }))}
                    placeholder="Enter correct answer"
                    data-testid="input-correct-answer"
                  />
                </div>
              )}
            </div>

            <Button onClick={addQuestion} className="w-full" data-testid="button-add-question">
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Questions List */}
      {questions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Questions ({questions.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {questions.map((question, index) => (
                <div key={question.id} className="border rounded-lg p-4 space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">Q{index + 1}.</span>
                        <Badge className={getQuestionTypeColor(question.type)}>
                          {question.type.replace('-', ' ')}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {question.marks} mark{question.marks > 1 ? 's' : ''}
                        </span>
                      </div>
                      <p className="text-sm">{question.question}</p>
                      
                      {question.options && question.options.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {question.options.map((option, optIndex) => (
                            option && (
                              <div key={optIndex} className="text-xs text-muted-foreground">
                                {String.fromCharCode(65 + optIndex)}. {option}
                              </div>
                            )
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => console.log('Duplicate question:', question.id)}
                        data-testid={`button-duplicate-question-${question.id}`}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => removeQuestion(question.id)}
                        data-testid={`button-remove-question-${question.id}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}