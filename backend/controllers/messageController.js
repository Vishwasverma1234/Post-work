import Message from "../models/Message.js";

export const sendMessage = async (req, res) => {
  const msg = await Message.create({
    sender: req.user.id,
    conversationId: req.body.conversationId,
    type: "text",
    content: req.body.content,
  });

  res.json(msg);
};

export const getMessages = async (req, res) => {
  const messages = await Message.find({
    conversationId: req.params.id,
  });
  res.json(messages);
};

// return every message in the database (public/community view)
export const getAllMessages = async (req, res) => {
  const messages = await Message.find().sort({ createdAt: 1 });
  res.json(messages);
};