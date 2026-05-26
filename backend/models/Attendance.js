const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  totalClasses: {
    type: Number,
    default: 0
  },
  attendedClasses: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

// Virtual property for percentage
attendanceSchema.virtual('percentage').get(function() {
  if (this.totalClasses === 0) return 0;
  return ((this.attendedClasses / this.totalClasses) * 100).toFixed(2);
});

// Method to calculate suggestions to maintain 75%
attendanceSchema.methods.getSuggestions = function() {
  const currentPercentage = this.totalClasses === 0 ? 0 : (this.attendedClasses / this.totalClasses) * 100;
  
  if (currentPercentage >= 75) {
    // How many can they miss and still be at or above 75%?
    let classesToMiss = 0;
    while (((this.attendedClasses) / (this.totalClasses + classesToMiss + 1)) >= 0.75) {
      classesToMiss++;
    }
    return {
      status: 'good',
      message: `You have ${currentPercentage.toFixed(1)}%. You can safely miss the next ${classesToMiss} class(es).`
    };
  } else {
    // How many do they need to attend consecutively to reach 75%?
    let classesToAttend = 0;
    while (((this.attendedClasses + classesToAttend) / (this.totalClasses + classesToAttend)) < 0.75) {
      classesToAttend++;
    }
    return {
      status: 'warning',
      message: `You are below 75% (${currentPercentage.toFixed(1)}%). You must attend the next ${classesToAttend} class(es) consecutively.`
    };
  }
};

attendanceSchema.set('toJSON', { virtuals: true });
attendanceSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
