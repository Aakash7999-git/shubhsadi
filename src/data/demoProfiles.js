const firstNames = {
  Bride: ['Aarohi', 'Meera', 'Ishita', 'Nandini', 'Riya', 'Ananya', 'Kavya', 'Simran', 'Zoya', 'Mitali', 'Pallavi', 'Sana', 'Tara', 'Diya', 'Navya', 'Aditi', 'Sakshi', 'Vanya', 'Ira', 'Kriti', 'Shruti', 'Tanvi', 'Radhika', 'Ayesha'],
  Groom: ['Arjun', 'Kabir', 'Rohan', 'Aditya', 'Vivaan', 'Aman', 'Kunal', 'Siddharth', 'Rahul', 'Dev', 'Nikhil', 'Yash', 'Aarav', 'Manav', 'Ishaan', 'Varun', 'Harsh', 'Veer', 'Mohan', 'Ankit', 'Dhruv', 'Raj', 'Samar', 'Om'],
}
const cities = [['Mumbai', 'Maharashtra'], ['Pune', 'Maharashtra'], ['Delhi', 'Delhi'], ['Bengaluru', 'Karnataka'], ['Lucknow', 'Uttar Pradesh'], ['Kolkata', 'West Bengal'], ['Ahmedabad', 'Gujarat'], ['Jaipur', 'Rajasthan'], ['Hyderabad', 'Telangana'], ['Chennai', 'Tamil Nadu'], ['Gonda', 'Uttar Pradesh'], ['Chandigarh', 'Punjab']]
const religions = ['Hindu', 'Muslim', 'Sikh', 'Christian', 'Jain', 'Buddhist']
const tongues = ['Hindi', 'English', 'Marathi', 'Bengali', 'Gujarati', 'Punjabi', 'Tamil', 'Telugu']
const education = ["Bachelor's Degree", "Master's Degree", 'Doctorate', 'Professional Qualification']
const professions = ['Architect', 'Product Designer', 'Software Engineer', 'Doctor', 'Teacher', 'Entrepreneur', 'Civil Engineer', 'Consultant']
const diets = ['Vegetarian', 'Non-Vegetarian', 'Eggetarian', 'Vegan']

export const demoProfiles = Array.from({ length: 48 }, (_, index) => {
  const gender = index % 2 ? 'Groom' : 'Bride'
  const city = cities[index % cities.length]
  const age = 24 + ((index * 3) % 13)
  const qualification = education[index % education.length]
  const name = firstNames[gender][Math.floor(index / 2)]
  const lastName = ['Sharma', 'Patel', 'Khan', 'Mehta', 'Singh', 'Iyer'][index % 6]
  const photoIndex = String((Math.floor(index / 2) % 12) + 1).padStart(2, '0')
  const photoUrl = gender === 'Bride'
    ? `/images/profiles/brides/bride-${photoIndex}.jpg`
    : `/images/profiles/grooms/groom-${photoIndex}.jpg`

  return {
    profileId: `SS-DEMO-${String(index + 1).padStart(3, '0')}`,
    firstName: name,
    lastName,
    gender,
    age,
    height: `${5 + (index % 2)}'${index % 10}"`,
    city: city[0],
    state: city[1],
    country: 'India',
    religion: religions[index % religions.length],
    community: ['General', 'Brahmin', 'Khatri', 'Rajput', 'Jain', 'Other'][index % 6],
    motherTongue: tongues[index % tongues.length],
    maritalStatus: index % 9 === 0 ? 'Divorced' : 'Never married',
    highestEducation: qualification,
    occupation: professions[index % professions.length],
    employmentStatus: index % 5 === 0 ? 'Business Owner' : 'Private Sector Employee',
    company: 'Illustrative organisation',
    income: ['₹2–5 LPA', '₹5–10 LPA', '₹10–20 LPA', '₹20–30 LPA'][index % 4],
    incomeVisible: index % 4 !== 0,
    diet: diets[index % diets.length],
    interests: [['Music', 'Reading'], ['Travel', 'Fitness'], ['Cooking', 'Nature'], ['Technology', 'Photography']][index % 4],
    completeness: 62 + ((index * 7) % 35),
    visibility: index % 17 === 0 ? 'hidden' : index % 7 === 0 ? 'limited' : 'visible',
    status: index % 19 === 0 ? 'inactive' : 'active',
    demoVerification: index % 3 === 0 ? 'Demo Verified' : 'Not Verified',
    lastActive: Date.now() - (index % 8) * 86400000,
    preferredLocation: city[0],
    preferredEducation: qualification,
    preferredProfession: professions[index % professions.length],
    preferredAge: `${age - 3}-${age + 4}`,
    familyType: index % 2 ? 'Nuclear' : 'Joint',
    familyValues: index % 3 ? 'Moderate' : 'Traditional',
    familyIntroduction: 'Illustrative family information for this frontend demonstration.',
    expectations: 'A thoughtful, kind and grounded life partner.',
    profilePhoto: true,
    hasPhoto: true,
    photoUrl,
    mobile: `+91 98765 ${String(10000 + index).slice(1)}`,
    email: `${name.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
  }
})
