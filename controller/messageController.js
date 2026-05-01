// let messages = [
//   {
//     id: 1,
//     text: "Hi there!",
//     user: "Alando",
//     added: new Date(),
//   },
//   {
//     id: 2,
//     text: "Hello World!",
//     user: "Charles",
//     added: new Date(),
//   },
// ];

import Message from "../models/Message.js";

//get all messages
//route /messages
export const getMessage = async (req, res) => {
  //--Using Array to store messages--
  // const limit = parseInt(req.query.limit);
  // if (!isNaN(limit) && limit >= 0) {
  //   return res.status(200).json(messages.slice(0, limit));
  // }
  // return res.status(200).json(messages);
  try {
    const messages = await Message.find().sort({ added: -1 });
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//get single message using id
//route /messages/:id
// export const getSingleMessage = (req, res, next) => {
//   const id = parseInt(req.params.id);
//   const message = messages.find((msg) => msg.id === id);
//   if (!message) {
//     const error = new Error("Message Not Found");
//     // error.status(400);
//     console.error("Error in fetching the message :", error);
//     // next(error);
//   }
//   return res.status(200).json(message);
// };

//post message
//route /messages {all fields}
export const addMessage = async (req, res) => {
  // console.log(req.body);
  // const newMessage = {
  //   id: messages.length + 1,
  //   text: req.body.text,
  //   user: req.body.user,
  //   added: new Date(),
  // };
  // if (!newMessage.text || !newMessage.user) {
  //   const error = new Error("Please enter a post title/user");
  //   //   error.status = 400;
  //   //   return next(error);
  // }
  // messages.push(newMessage);
  // res.status(200).json(messages);

  try {
    const newMessage = new Message({
      text: req.body.text,
      user: req.body.user || "Anonymous",
    });
    const saved = await newMessage.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

//update message
export const updateMessage = async (req, res, next) => {
  // const id = parseInt(req.params.id);
  // const message = messages.find((msg) => msg.id === id);
  // if (!message) {
  //   const error = new Error("User Not Found");
  //   console.log(error);
  //   // error.status = 400;
  //   // return next(error);
  // }
  // if (req.body.text) message.text = req.body.text;
  // if (req.body.user) message.user = req.body.user;
  // return res.status(200).json(messages);

  try {
    const updatedMessage = await Message.findByIdAndUpdate(
      req.params.id,
      {
        text: req.body.text,
        user: req.body.user,
      },
      { new: true, runValidators: true },
    );
    if (!updatedMessage) {
      return (res.status(404), json({ error: "message not found" }));
    }
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

//delete message
export const deleteMessage = async (req, res, next) => {
  // const id = req.params.id;
  // const newMessages = messages.filter((msg) => msg.id !== id);
  // messages = newMessages;
  // return res.status(200).json(messages);

  try {
    const deletedMessage = await Message.findByIdAndDelete(req.params.id);
    if (!deleteMessage) {
      return res.status(404).json({ error: "message not found" });
    }
    res.json({
      message: "message delete successfully",
      deletedId: req.params.id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
