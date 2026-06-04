const fs = require("node:fs/promises");
const path = require("node:path");

const randomNum = () => {
 const id = Math.floor(Math.random() * 10) + 1;
 return id.toString();
};
const getData = async (req, res) => {
  try {
    console.log("hitting requestt")
    const filePath = path.join(__dirname, "../diary.json");
    const data = await fs.readFile(filePath, "utf8");
    const parsedData = JSON.parse(data);
    console.log(parsedData)
    if (!parsedData.diary) {
      return res.status(404).json({
        data: {},
        success: false,
        message: "Could not find any diary entries.",
      });
    }
    return res.status(200).json(parsedData);
  } catch (err) {
    return res.status(500).json({
      data: {},
      success: false,
      message: "Something went wrong in the project controller",
      error: err,
    });
  }
};

const addData = async (req, res) => {
  try {
    const filePath = path.join(__dirname, "../diary.json");
    const data = await fs.readFile(filePath, "utf8");
    const parseData = JSON.parse(data);
    parseData.diary.unshift({ ...req.body, id: randomNum() });
    await fs.writeFile(filePath, JSON.stringify(parseData));
    return res.status(201).json(parseData);
  } catch (err) {
    return res.status(500).json({
      data: {},
      success: false,
      message: "Something went wrong in the project controller",
      error: err,
    });
  }
};

const deleteData = async (req, res) => {
  try {
    const id = req.params.id;
    const filePath = path.join(__dirname, "../diary.json");
    const data = await fs.readFile(filePath, "utf8");
    const parseData = JSON.parse(data);
    const newData = parseData.diary.filter((item) => item.id !== id);
    await fs.writeFile(filePath, JSON.stringify({diary : newData}));
    return res.status(201).json({diary : newData});
  } catch (err) {
    return res.status(500).json({
      data: {},
      success: false,
      message: "Something went wrong in the project controller",
      error: err,
    });
  }
};

const updateData = async (req, res) => {
  try {
    const id = req.params.id;
    const filePath = path.join(__dirname, "../diary.json");
    const data = await fs.readFile(filePath, "utf8");
    const parseData = JSON.parse(data);
    const idx = parseData.diary.findIndex(item => item.id === id);
    parseData.diary[idx] = {...req.body, id};
    await fs.writeFile(filePath, JSON.stringify(parseData));
    return res.status(201).json(parseData);
  } catch (err) {
    return res.status(500).json({
      data: {},
      success: false,
      message: "Something went wrong in the project controller",
      error: err,
    });
  }
};

module.exports = {
  getData,
  addData,
  deleteData,
  updateData
};
