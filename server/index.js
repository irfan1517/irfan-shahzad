import express from 'express';
import connectDB from './controller/connection.js';
const app = express();
const port = 3000;
import mongoose from 'mongoose';
import multer from 'multer';
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));
import cors from "cors";
app.use(cors());
connectDB();
app.get('/', (req, res) => {
  res.render("uploadForm")
});

//Books Collection schema and model
const booksSchema = new mongoose.Schema({
  name: String,
  author: String,
  price: Number
});

const Book = mongoose.model("Book", booksSchema, "booksCollection");

//API to get data from MongoDB
app.get('/api/booksInfo', async (req, res) => {
  const books = await Book.find();
  res.json(books);
});
//display books code goes here
//Books display Collection schema and model
const FileSchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  filePath: { type: String, required: true }, // This stores the URL/path
  fileType: { type: String },
  uploadDate: { type: Date, default: Date.now }
});
const File = mongoose.model("books", FileSchema,);


//Multer

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage: storage });

//Form link
app.post('/upload', upload.single('file'), (req, res) => {
  const newFile = new File({
      fileName: req.file.originalname,
      filePath: req.file.path // e.g., 'uploads/image-123.jpg'
    });
    newFile.save()
      .then(() => console.log('File saved to database'))
      .catch(err => console.error('Error saving file to database:', err));
  res.redirect('/');
  });

  //API to get data from MongoDB
  app.get('/api/booksDownload', async (req, res) => {
  const booksDownload = await File.find();
  res.json(booksDownload);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});