const Review = require('../models/review.js');

exports.getAllReviews = async (req, res, next) => {
    try {
    const reviews = await Review.find().sort({ fechaCreacion: -1 });
    res.json(reviews);
    } catch (err) { next(err); }
};

exports.getReviewsByGame = async (req, res, next) => {
    try {
    const reviews = await Review.find({ juegoId: req.params.juegoId }).sort({ fechaCreacion: -1 });
    res.json(reviews);
    } catch (err) { next(err); }
};

exports.createReview = async (req, res, next) => {
    try {
    const review = new Review(req.body);
    const saved = await review.save();
    res.status(201).json(saved);
    } catch (err) { next(err); }
};

exports.updateReview = async (req, res, next) => {
    try {
    const data = { ...req.body, fechaActualizacion: new Date() };
    const updated = await Review.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ msg: 'Reseña no encontrada' });
    res.json(updated);
    } catch (err) { next(err); }
};

exports.deleteReview = async (req, res, next) => {
    try {
    const removed = await Review.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ msg: 'Reseña no encontrada' });
    res.json({ msg: 'Reseña eliminada' });
    } catch (err) { next(err); }
};
