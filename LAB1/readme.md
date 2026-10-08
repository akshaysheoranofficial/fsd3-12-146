# EventLoop
<<<<<<< HEAD
JS is synchronous and single threaded by default

## There can ve async behaviour 
- with BroswerAPI - setTimeout, setInterval, nextTick
- with promises
- with event handlers

## Promise
- A function not executed immediately but it must be executed after a while. Meanwhile it has sme status during the execution. At final it may resolve (success) or reject.

## Modern JavaScript is divided into 2 categories
1. Common JS (.cjs) => support OOPS => require
- priority (nextTick, )
2. ModuleJS (.mjs) => follows modular approach => import
- priority (Promise, nextTick, setImmediate/setTimeout)
=======

JS is synchronous and single threaded bydefault

## There can be async behaviour

- with BrowserAPI - setTimeout, setInterval, setImmediate, nextTick
- with promises
- with event handlers

MOdern JS is of two types

1. CommonJS (.cjs) -> supports OOPS -> require
   - priority (nextTick, Promise, setImmediate/setTimeout)
2. ModuleJS (.mjs) -> follow modular approach -> import
   - priority (Promise, nextTick, setImmediate/setTimeout)
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
