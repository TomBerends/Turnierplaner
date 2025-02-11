import mongoose from 'mongoose';

const turnierSchema = new mongoose.Schema({
	turnier_id: {
		type: Number,
		unique: true,
		required: true,
	},
	max_teilnehmer_anzahl: {
		type: Number,
		required: true,
	},
	deadline: {
		type: Date,
		required: true,
	},
	turnier_date: {
		type: Date,
		required: true,
	},
	adresse: {
		strasse: String,
		stadt: String,
		plz: String,
	},
	spielfelder_anzahl: {
		type: Number,
		required: true,
	},
	turnierlizenz: {
		type: String,
		required: true,
		enum: ['keine Lizenz erforderlich', 'Lizenznummer nötig'],
		spieler: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], //es sollen nur die Spieler referenziert werden
	},
});

turnierSchema.virtual('fullAddress').get(function () {
	return `${this.adresse.strasse}, ${this.adresse.plz} ${this.adresse.stadt}`;
});
//
turnierlizenz.validateBeforeSave = false;
turnierlizenz
	.save()
	.then(() => console.log(''))
	.catch((err) => console.error('Fehler:', err.message));

export default mongoose.model('Turnier', turnierSchema);
