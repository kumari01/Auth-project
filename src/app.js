const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const authRouter = require('./Router/auth.router');
const postsRouter = require('./Router/posts.router');
app.use(express.json());
app.use(cookieParser());


app.use('/api/auth', authRouter);
app.use('/api/posts', postsRouter);
module.exports = app;