const Message = require("../models/Message");

exports.sendMessage = async (req, res) => {
  const msg = await Message.create(req.body);
  res.json(msg);
};

exports.getMessages = async (req, res) => {
  const { sender, receiver } = req.params;

  const messages = await Message.find({
    $or: [
      { sender, receiver },
      { sender: receiver, receiver: sender }
    ]
  });

  res.json(messages);
};
