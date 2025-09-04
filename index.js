const express = require("express");
const app = express();
const port = 3001;

const data = {
  student: [
    {
      sid: "C20230223",
      name: "Lovejoy Olitres",
      program: "BSIT",
      yearlevel: "3",
    },
    { sid: "C20230221", name: "Diana Brazil", program: "BSIT", yearlevel: "3" },
    { sid: "C20230224", name: "Jolina Empon", program: "BSIT", yearlevel: "3" },
    {
      sid: "C20230222",
      name: "Camela Nalzaro",
      program: "BSIT",
      yearlevel: "3",
    },
    { sid: "C20230225", name: "Marjon Abgao", program: "BSBA", yearlevel: "4" },
    { sid: "C20230227", name: "Mico Palco", program: "BSIT", yearlevel: "3" },
    { sid: "C20230226", name: "Mark Brown", program: "BSTM", yearlevel: "2" },
  ],

  teachers: [
    { tid: "20201653", name: "Jhesorly Laid", college: "ICT" },
    { tid: "20201654", name: "Jerson Maneja", college: "ICT" },
    { tid: "20201655", name: "Judyvie Novo", college: "ICT" },
    { tid: "20201656", name: "Shane Ymata", college: "ICT" },
    { tid: "20201657", name: "Manny Tomaquin", college: "ICT" },
  ],
};

app.use(express.json());
app.get("/student/BSIT", (req, res) => {
  const students = data.student;
  res.status(200).json(BSIT_student);
});

app.get("/students/", (req, res) => {
  const students = data.student;
  const program = data.program_thirdyear;
});
app.get("/student", (req, res) => {
  res.status(200).json({ message: "Hello from express on port 3001" });
});
app.get("/student", (req, res) => {
  res.status(200).json(data.students);
});

app.get("/teachers", (req, res) => {
  res.status(200).json(data.teacher);
});

app.get("/all", (req, res) => {
  res.status(200).json("Hello World");
});
app.post("/students/", (req, res) => {
  const newStudent = req.body;
  data.students = [...data.students, newStudent];
  res.status(200).json({ message: "student added succesfully" });
});

app.put("students/:id", (req, res) => {
  const updateStudentData = req.body;
  const index = data.student.findIndex((student = student.sid === id));
  if (index === -1) {
    return res.status(404).json({ message: "student id not found!" });
  }

  data.students[index].name = updateStudentData.name;
  data.students[index].program = updateStudentData.program;
  data.students[index].yearlevel = updateStudentData.yearlevel;

  res.status(200).json(data.students[index]);
});
app.delete("/student/:id", (req, res) => {
  const id = req.params.id;
  const studentIndex = data.student.findIndex((student) => student.sid === id);
  if (studentIndex === -1) {
    return res.status(200).json({ message: "Succesfully Deleted!!" });
  }
});

app.listen(port, () => {
  console.log(`The server is listening on port http://localhost:${port}`);
});
