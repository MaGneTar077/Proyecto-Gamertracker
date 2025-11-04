const Game = require('../models/game.js');
const Review = require('../models/review.js');

exports.getAllGames = async (req, res, next) => {
    try {
    const games = await Game.find().sort({ fechaCreacion: -1 });
    res.json(games);
    } catch (err) { next(err); }
};

exports.getGameById = async (req, res, next) => {
    try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ msg: 'Juego no encontrado' });
    res.json(game);
    } catch (err) { next(err); }
};

exports.createGame = async (req, res, next) => {
    try {
    const newGame = new Game(req.body);
    const saved = await newGame.save();
    res.status(201).json(saved);
    } catch (err) { next(err); }
};

exports.updateGame = async (req, res, next) => {
    try {
    const updated = await Game.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ msg: 'Juego no encontrado' });
    res.json(updated);
    } catch (err) { next(err); }
};

exports.deleteGame = async (req, res, next) => {
    try {
    const game = await Game.findByIdAndDelete(req.params.id);
    if (!game) return res.status(404).json({ msg: 'Juego no encontrado' });
    

    await Review.deleteMany({ juegoId: req.params.id });
    res.json({ msg: 'Juego eliminado' });
    } catch (err) { next(err); }
};
