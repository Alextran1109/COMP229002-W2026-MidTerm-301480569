let BookModel = require('../models/books');

module.exports.getBook = async function (req, res, next) {
  try {
    let book = await BookModel.findOne({ _id: req.params.id });

    res.json({
      success: true,
      message: "Book retrieved successfully.",
      data: book ? book.toJSON() : book
    });

  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.create = async function (req, res, next) {
  try {
    let book = req.body;

    let result = await BookModel.create(book);
    console.log("Result: ", result);

    res.status(200);
    res.json(
      {
        success: true,
        message: "Book created successfully.",
        data: result.toJSON()
      }
    );

  } catch (error) {
    console.log(error);
    next(error);
  }

}

module.exports.getAll = async function (req, res, next) {
  try {
    let list = await BookModel.find();

    res.json({
        success: true,
        message: "Book list retrieved successfully.",
        data: list
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.update = async function (req, res, next) {
  try {
    let id = req.params.id;

    let result = await BookModel.updateOne({ _id: id }, req.body);
    console.log("Result: ", result);

    if (result.modifiedCount > 0) {
      res.status(200);
      res.json(
        {
          success: true,
          message: "Book updated successfully."
        }
      );
    } else {
      throw new Error('Book not updated. Are you sure it exists?')
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
}


module.exports.remove = async function (req, res, next) {
  try {
    let result = await BookModel.deleteOne({ _id: req.params.id });
    console.log("Result: ", result);

    if (result.deletedCount > 0) {
      res.status(200);
      res.json(
        {
          success: true,
          message: "Book deleted successfully."
        }
      );
    } else {
      throw new Error('Book not deleted. Are you sure it exists?')
    }

  } catch (error) {
    console.log(error);
    next(error);
  }
}
