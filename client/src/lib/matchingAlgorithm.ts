import { College, StudentProfile, CollegeRecommendation, FitLevel } from "@shared/schema";

export function getRecommendations(
  colleges: College[],
  profile: StudentProfile
): CollegeRecommendation[] {
  const recommendations: CollegeRecommendation[] = colleges
    .map((college) => {
      const { fitLevel, fitScore, eligibilityStatus } = calculateFit(college, profile);
      return {
        ...college,
        fitLevel,
        fitScore,
        eligibilityStatus,
      };
    })
    .filter((rec) => {
      // Apply budget filter
      if (rec.feesPerYear > profile.preferences.maxBudget) return false;
      
      // Apply state filter
      if (profile.preferences.states.length > 0 && 
          !profile.preferences.states.includes(rec.state)) return false;
      
      // Apply course filter
      if (profile.preferences.courseTypes.length > 0 &&
          !rec.courses.some(c => profile.preferences.courseTypes.includes(c))) return false;
      
      return true;
    })
    .sort((a, b) => b.fitScore - a.fitScore);

  return recommendations;
}

function calculateFit(
  college: College,
  profile: StudentProfile
): { fitLevel: FitLevel; fitScore: number; eligibilityStatus: boolean } {
  let fitScore = 0;
  let eligibilityStatus = true;

  // Check minimum percentage
  if (profile.academicDetails.percentage < college.minPercentage) {
    eligibilityStatus = false;
  }

  // Score based on entrance exam performance
  const examScore = getExamScore(college, profile);
  const scoreDifference = examScore - college.cutoffScore;

  // Determine fit level
  let fitLevel: FitLevel;
  if (scoreDifference >= 10) {
    fitLevel = 'Safe';
    fitScore = 90 + Math.min(scoreDifference - 10, 10);
  } else if (scoreDifference >= -10) {
    fitLevel = 'Moderate';
    fitScore = 70 + (scoreDifference + 10) * 2;
  } else {
    fitLevel = 'Reach';
    fitScore = 50 + Math.max(scoreDifference + 10, -40);
    eligibilityStatus = false;
  }

  // Adjust score based on preferences match
  if (profile.preferences.states.includes(college.state)) {
    fitScore += 5;
  }
  
  if (college.courses.some(c => profile.preferences.courseTypes.includes(c))) {
    fitScore += 5;
  }

  return {
    fitLevel,
    fitScore: Math.min(100, Math.max(0, fitScore)),
    eligibilityStatus,
  };
}

function getExamScore(college: College, profile: StudentProfile): number {
  // Get relevant exam score based on what the college accepts
  if (college.entranceExams.includes('JEE Advanced') && profile.academicDetails.jeeScore) {
    return profile.academicDetails.jeeScore;
  }
  if (college.entranceExams.includes('JEE Main') && profile.academicDetails.jeeScore) {
    return profile.academicDetails.jeeScore;
  }
  if (college.entranceExams.includes('NEET') && profile.academicDetails.neetScore) {
    return (profile.academicDetails.neetScore / 720) * 100; // Convert to percentile
  }
  if (college.entranceExams.includes('SAT') && profile.academicDetails.satScore) {
    return (profile.academicDetails.satScore / 1600) * 100; // Convert to percentile
  }
  if (college.entranceExams.includes('EAMCET') && profile.academicDetails.eamcetRank) {
    return Math.max(0, 100 - (profile.academicDetails.eamcetRank / 1000)); // Rough conversion
  }
  
  // Fallback to percentage
  return profile.academicDetails.percentage;
}

export function filterColleges(
  colleges: CollegeRecommendation[],
  filters: {
    states: string[];
    tiers: string[];
    courses: string[];
    exams: string[];
    feesRange: [number, number];
    cutoffRange: [number, number];
  }
): CollegeRecommendation[] {
  return colleges.filter((college) => {
    if (filters.states.length > 0 && !filters.states.includes(college.state)) {
      return false;
    }
    
    if (filters.tiers.length > 0 && !filters.tiers.includes(college.tier)) {
      return false;
    }
    
    if (filters.courses.length > 0 && 
        !college.courses.some(c => filters.courses.includes(c))) {
      return false;
    }
    
    if (filters.exams.length > 0 && 
        !college.entranceExams.some(e => filters.exams.includes(e))) {
      return false;
    }
    
    if (college.feesPerYear < filters.feesRange[0] || 
        college.feesPerYear > filters.feesRange[1]) {
      return false;
    }
    
    if (college.cutoffScore < filters.cutoffRange[0] || 
        college.cutoffScore > filters.cutoffRange[1]) {
      return false;
    }
    
    return true;
  });
}
