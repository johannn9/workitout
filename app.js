// Workout data for all three levels
const workoutData = {
    beginner: [
        {
            name: "Jumping Jacks",
            duration: 30,
            description: "Stand with feet together, jump while spreading legs and raising arms overhead. Return to starting position.",
            icon: "🤸",
            videoUrl: "https://www.youtube.com/watch?v=c4xH2gJVGew"
        },
        {
            name: "Bodyweight Squats",
            duration: 30,
            description: "Stand with feet shoulder-width apart. Lower your body by bending knees and pushing hips back. Keep chest up and return to standing.",
            icon: "🦵",
            videoUrl: "https://www.youtube.com/watch?v=UoCL6nLZMSY"
        },
        {
            name: "Push-ups (Knees)",
            duration: 30,
            description: "Start in plank position on your knees. Lower your chest toward the ground, keeping elbows at 45 degrees. Push back up.",
            icon: "💪",
            videoUrl: "https://www.youtube.com/watch?v=IODxDxX7oi4"
        },
        {
            name: "Lunges",
            duration: 30,
            description: "Step forward with one leg, lowering hips until both knees are bent at 90 degrees. Push back to starting position and alternate legs.",
            icon: "🚶",
            videoUrl: "https://www.youtube.com/watch?v=D7KaRYc3QZM"
        },
        {
            name: "Plank Hold",
            duration: 30,
            description: "Hold a push-up position on your forearms. Keep body straight from head to heels. Engage your core.",
            icon: "🧘",
            videoUrl: "https://www.youtube.com/watch?v=pSHjTRCQxIw"
        },
        {
            name: "Mountain Climbers (Slow)",
            duration: 30,
            description: "In plank position, bring one knee toward chest, then switch legs in a running motion. Keep it controlled.",
            icon: "🏃",
            videoUrl: "https://www.youtube.com/watch?v=1WkVrbGdRnY"
        },
        {
            name: "Glute Bridges",
            duration: 30,
            description: "Lie on your back with knees bent. Lift hips toward ceiling, squeezing glutes. Lower back down.",
            icon: "🍑",
            videoUrl: "https://www.youtube.com/watch?v=8aNSbWmSJhE"
        },
        {
            name: "Arm Circles",
            duration: 30,
            description: "Extend arms out to sides. Make small circles forward for 15 seconds, then backward for 15 seconds.",
            icon: "⭕",
            videoUrl: "https://www.youtube.com/watch?v=K9S1lFqfVKE"
        },
        {
            name: "High Knees (Marching)",
            duration: 30,
            description: "March in place, bringing knees up toward chest. Swing arms naturally. Keep it controlled.",
            icon: "🦵",
            videoUrl: "https://www.youtube.com/watch?v=gCq8HLrDgRE"
        },
        {
            name: "Standing Side Crunches",
            duration: 30,
            description: "Stand with hands behind head. Bring right elbow to right knee, then left elbow to left knee. Alternate sides.",
            icon: "🔄",
            videoUrl: "https://www.youtube.com/watch?v=6eB0Tzj3yVE"
        }
    ],
    intermediate: [
        {
            name: "Jumping Jacks",
            duration: 40,
            description: "Stand with feet together, jump while spreading legs and raising arms overhead. Return to starting position with more intensity.",
            icon: "🤸",
            videoUrl: "https://www.youtube.com/watch?v=c4xH2gJVGew"
        },
        {
            name: "Push-ups",
            duration: 40,
            description: "Start in full plank position. Lower chest toward ground, keeping body straight. Push back up explosively.",
            icon: "💪",
            videoUrl: "https://www.youtube.com/watch?v=IODxDxX7oi4"
        },
        {
            name: "Reverse Lunges",
            duration: 40,
            description: "Step backward with one leg, lowering hips until both knees are bent at 90 degrees. Push front foot to return. Alternate legs.",
            icon: "🚶",
            videoUrl: "https://www.youtube.com/watch?v=qEbxPLzUv_I"
        },
        {
            name: "Plank Shoulder Taps",
            duration: 40,
            description: "Hold plank position. Tap right shoulder with left hand, then left shoulder with right hand. Keep hips stable.",
            icon: "👆",
            videoUrl: "https://www.youtube.com/watch?v=O5Va-1F8iN0"
        },
        {
            name: "Mountain Climbers",
            duration: 40,
            description: "In plank position, rapidly bring knees toward chest in a running motion. Keep core engaged.",
            icon: "🏃",
            videoUrl: "https://www.youtube.com/watch?v=nmkq039uLYI"
        },
        {
            name: "Burpees (No Jump)",
            duration: 40,
            description: "Drop to squat, kick feet back to plank, do a push-up, jump feet to squat, stand up. No jump at top yet.",
            icon: "🔥",
            videoUrl: "https://www.youtube.com/watch?v=auC7vfXJlcg"
        },
        {
            name: "Bicycle Crunches",
            duration: 40,
            description: "Lie on back, hands behind head. Bring right elbow to left knee while extending right leg. Alternate sides.",
            icon: "🚴",
            videoUrl: "https://www.youtube.com/watch?v=9FG667OfTvA"
        },
        {
            name: "Jump Squats",
            duration: 40,
            description: "Perform a regular squat, then explode upward into a jump. Land softly and immediately go into next rep.",
            icon: "🦘",
            videoUrl: "https://www.youtube.com/watch?v=V_0pGBvaVAk"
        },
        {
            name: "Side Plank (Each Side)",
            duration: 40,
            description: "Lie on side, prop up on forearm. Lift hips to form straight line. Hold for 20 seconds each side.",
            icon: "🧘",
            videoUrl: "https://www.youtube.com/watch?v=1vxTh6pZAKE"
        },
        {
            name: "High Knees Running",
            duration: 40,
            description: "Run in place, bringing knees up as high as possible. Pump arms vigorously. Maximum intensity!",
            icon: "⚡",
            videoUrl: "https://www.youtube.com/watch?v=gCq8HLrDgRE"
        }
    ],
    advanced: [
        {
            name: "Burpees with Jump",
            duration: 45,
            description: "Full burpee: drop to squat, kick back to plank, push-up, jump feet to squat, explode into vertical jump.",
            icon: "🔥",
            videoUrl: "https://www.youtube.com/watch?v=auC7vfXJlcg"
        },
        {
            name: "Plyometric Push-ups",
            duration: 45,
            description: "Perform push-up but explode up so hands leave the ground. Land softly and immediately go into next rep.",
            icon: "💥",
            videoUrl: "https://www.youtube.com/watch?v=O5Va-1F8iN0"
        },
        {
            name: "Jump Lunges",
            duration: 45,
            description: "Start in lunge position. Jump and switch legs in mid-air, landing in opposite lunge. Continue alternating.",
            icon: "🦘",
            videoUrl: "https://www.youtube.com/watch?v=5p8jCKvXtQo"
        },
        {
            name: "Mountain Climber Sprints",
            duration: 45,
            description: "Maximum speed mountain climbers. Drive knees to chest as fast as possible while maintaining form.",
            icon: "⚡",
            videoUrl: "https://www.youtube.com/watch?v=nmkq039uLYI"
        },
        {
            name: "Diamond Push-ups",
            duration: 45,
            description: "Hands close together forming diamond shape. Lower chest to hands. Targets triceps intensely.",
            icon: "💎",
            videoUrl: "https://www.youtube.com/watch?v=jC0iCDXEXdo"
        },
        {
            name: "Pistol Squat Progression",
            duration: 45,
            description: "Stand on one leg, extend other leg forward. Lower into single-leg squat. Use support if needed. Alternate legs.",
            icon: "🦵",
            videoUrl: "https://www.youtube.com/watch?v=SqJCgJPKwRw"
        },
        {
            name: "V-Ups",
            duration: 45,
            description: "Lie flat, simultaneously lift torso and legs to touch toes. Lower with control. Full range of motion.",
            icon: "📐",
            videoUrl: "https://www.youtube.com/watch?v=8iLHM9cMKao"
        },
        {
            name: "Spiderman Plank",
            duration: 45,
            description: "In plank position, bring right knee to right elbow, return, then left knee to left elbow. Keep hips low.",
            icon: "🕷️",
            videoUrl: "https://www.youtube.com/watch?v=RH7vIua6bJE"
        },
        {
            name: "Tuck Jumps",
            duration: 45,
            description: "Jump explosively, bringing knees to chest at peak. Land softly and immediately jump again.",
            icon: "🚀",
            videoUrl: "https://www.youtube.com/watch?v=V_0pGBvaVAk"
        },
        {
            name: "Commandos",
            duration: 45,
            description: "Start in forearm plank. Push up to hand plank one arm at a time, then back down to forearms. Alternate lead arm.",
            icon: "🎖️",
            videoUrl: "https://www.youtube.com/watch?v=O5Va-1F8iN0"
        }
    ]
};

// App state
let currentLevel = null;
let currentWorkout = [];
let currentExerciseIndex = 0;
let isResting = false;
let exerciseTimer = null;
let restTimer = null;
let totalSecondsRemaining = 900; // 15 minutes
let totalTimerInterval = null;

// DOM Elements
const levelScreen = document.getElementById('level-screen');
const workoutScreen = document.getElementById('workout-screen');
const completionScreen = document.getElementById('completion-screen');
const restScreen = document.getElementById('rest-screen');
const exerciseScreen = document.getElementById('exercise-screen');
const levelCards = document.querySelectorAll('.level-card');
const backBtn = document.getElementById('back-btn');
const skipBtn = document.getElementById('skip-btn');
const restartBtn = document.getElementById('restart-btn');
const exerciseNameEl = document.getElementById('exercise-name');
const exerciseIconEl = document.getElementById('exercise-icon');
const exerciseTimerEl = document.getElementById('exercise-timer');
const exerciseRepsEl = document.getElementById('exercise-reps');
const exerciseDescEl = document.getElementById('exercise-desc');
const videoLinkEl = document.getElementById('video-link');
const restTimerEl = document.getElementById('rest-timer');
const exerciseCounterEl = document.getElementById('exercise-counter');
const totalTimerEl = document.getElementById('total-timer');
const progressFillEl = document.getElementById('progress-fill');
const completedExercisesEl = document.getElementById('completed-exercises');
const caloriesBurnedEl = document.getElementById('calories-burned');

// Initialize level selection
levelCards.forEach(card => {
    card.addEventListener('click', () => {
        currentLevel = card.dataset.level;
        startWorkout(currentLevel);
    });
});

backBtn.addEventListener('click', () => {
    stopAllTimers();
    showScreen(levelScreen);
});

skipBtn.addEventListener('click', () => {
    nextExercise();
});

restartBtn.addEventListener('click', () => {
    showScreen(levelScreen);
    currentLevel = null;
    currentWorkout = [];
    currentExerciseIndex = 0;
    totalSecondsRemaining = 900;
});

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function startWorkout(level) {
    currentWorkout = [...workoutData[level]];
    currentExerciseIndex = 0;
    totalSecondsRemaining = 900;
    
    showScreen(workoutScreen);
    startTotalTimer();
    startExercise();
}

function startTotalTimer() {
    updateTotalTimerDisplay();
    totalTimerInterval = setInterval(() => {
        totalSecondsRemaining--;
        updateTotalTimerDisplay();
        
        if (totalSecondsRemaining <= 0) {
            completeWorkout();
        }
    }, 1000);
}

function updateTotalTimerDisplay() {
    const minutes = Math.floor(totalSecondsRemaining / 60);
    const seconds = totalSecondsRemaining % 60;
    totalTimerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startExercise() {
    if (currentExerciseIndex >= currentWorkout.length) {
        completeWorkout();
        return;
    }

    isResting = false;
    restScreen.style.display = 'none';
    exerciseScreen.style.display = 'block';

    const exercise = currentWorkout[currentExerciseIndex];
    
    exerciseNameEl.textContent = exercise.name;
    exerciseIconEl.textContent = exercise.icon;
    exerciseTimerEl.textContent = exercise.duration;
    exerciseRepsEl.textContent = `${exercise.duration} seconds`;
    exerciseDescEl.textContent = exercise.description;
    videoLinkEl.href = exercise.videoUrl;
    
    exerciseCounterEl.textContent = `${currentExerciseIndex + 1}/${currentWorkout.length}`;
    
    const progress = ((currentExerciseIndex) / currentWorkout.length) * 100;
    progressFillEl.style.width = `${progress}%`;

    let timeLeft = exercise.duration;
    
    clearInterval(exerciseTimer);
    exerciseTimer = setInterval(() => {
        timeLeft--;
        exerciseTimerEl.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(exerciseTimer);
            startRest();
        }
    }, 1000);
}

function startRest() {
    isResting = true;
    exerciseScreen.style.display = 'none';
    restScreen.style.display = 'block';

    let restTimeLeft = 5;
    restTimerEl.textContent = restTimeLeft;

    clearInterval(restTimer);
    restTimer = setInterval(() => {
        restTimeLeft--;
        restTimerEl.textContent = restTimeLeft;
        
        if (restTimeLeft <= 0) {
            clearInterval(restTimer);
            currentExerciseIndex++;
            startExercise();
        }
    }, 1000);
}

function nextExercise() {
    clearInterval(exerciseTimer);
    currentExerciseIndex++;
    startExercise();
}

function stopAllTimers() {
    clearInterval(exerciseTimer);
    clearInterval(restTimer);
    clearInterval(totalTimerInterval);
}

function completeWorkout() {
    stopAllTimers();
    progressFillEl.style.width = '100%';
    
    completedExercisesEl.textContent = currentWorkout.length;
    const calories = Math.floor(Math.random() * 50) + 120;
    caloriesBurnedEl.textContent = `~${calories}`;
    
    showScreen(completionScreen);
}

// Prevent accidental navigation
window.addEventListener('beforeunload', (e) => {
    if (currentLevel && totalSecondsRemaining > 0) {
        e.preventDefault();
        e.returnValue = '';
    }
});
