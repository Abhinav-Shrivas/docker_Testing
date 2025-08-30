const fs = require("node:fs/promises");

const randomNum = () => {
 const id = Math.floor(Math.random() * 10) + 1;
 return id.toString();
};
const getData = async (req, res) => {
  try {
    const data = await fs.readFile("diary.json", "utf8");
    const parsedData = JSON.parse(data);
    if (!parsedData.diary) {
      throw new NotFoundError("Could not find any events.");
    }
    return res.status(201).json(parsedData );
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
    const data = await fs.readFile("diary.json", "utf8");
    const parseData = JSON.parse(data);
    parseData.diary.unshift({ ...req.body, id: randomNum() });
    await fs.writeFile("diary.json", JSON.stringify(parseData));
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
    const data = await fs.readFile("diary.json", "utf8");
    const parseData = JSON.parse(data);
    const newData = parseData.diary.filter((item) => item.id !== id);
    await fs.writeFile("diary.json", JSON.stringify({diary : newData}));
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
    const data = await fs.readFile("diary.json", "utf8");
    const parseData = JSON.parse(data);
    const idx = parseData.diary.findIndex(item => item.id === id);
    parseData.diary[idx] = {...req.body, id};
    await fs.writeFile("diary.json", JSON.stringify(parseData));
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
