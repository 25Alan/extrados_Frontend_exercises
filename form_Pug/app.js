const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');

const indexRouter = require('./routes/index');
const query_logRouter = require('./routes/query_log');
const contactRouter = require('./routes/contact');
const calcRouter = require('./routes/calcBootstrap');
const apiPockemon = require('./routes/apiPockemon');

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

// Valores por defecto del layout; cada ruta puede reemplazarlos
Object.assign(app.locals, {
  titlePage: 'Error',
  urlHome: '/',
  urlInquiries: '/query_log',
  urlContact: '/contact',
  urlCalc: '/calc',
  urlPockemon: '/apiPockemon'
});

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended : false}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/query_log', query_logRouter);
app.use('/contact', contactRouter);
app.use('/calc', calcRouter);
app.use('/apiPockemon', apiPockemon);

app.use((req, res, next) => {
  next(createError(404));
});

app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;