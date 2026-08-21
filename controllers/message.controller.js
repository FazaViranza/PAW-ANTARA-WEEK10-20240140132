const { Message } = require('../models');
const sendResponse = require('../utils/response');

async function getMessages(req, res) {
  try {
    const messages = await Message.findAll({
      order: [['createdAt', 'ASC']],
    });

    return sendResponse(res, {
      message: 'Berhasil mengambil riwayat percakapan',
      data: messages,
    });
  } catch (err) {
    return sendResponse(res, {
      code: 500,
      success: false,
      message: err.message,
    });
  }
}

module.exports = {
  getMessages,
};