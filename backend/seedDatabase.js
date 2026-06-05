const User = require('./models/User');
const Student = require('./models/Student');
const Class = require('./models/Class');

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});
    await Class.deleteMany({});

    console.log('Creating admin user...');
    const admin = new User({
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'password123',
      role: 'admin',
      phone: '1234567890'
    });
    await admin.save();

    console.log('Creating teacher...');
    const teacher = new User({
      name: 'John Teacher',
      email: 'teacher@test.com',
      password: 'password123',
      role: 'teacher',
      phone: '9876543210'
    });
    await teacher.save();

    console.log('Creating students...');
    const studentUsers = [];
    const studentNames = ['Alice Smith', 'Bob Johnson', 'Charlie Brown', 'Diana Prince', 'Eve Wilson'];
    
    for (let i = 0; i < studentNames.length; i++) {
      const studentUser = new User({
        name: studentNames[i],
        email: `student${i + 1}@test.com`,
        password: 'password123',
        role: 'student',
        phone: `555000${i}`
      });
      await studentUser.save();
      studentUsers.push(studentUser);

      // Create student profile
      const student = new Student({
        userId: studentUser._id,
        rollNumber: `STU-${1001 + i}`,
        classSection: 'CS101',
        department: 'Computer Science',
        semester: 3
      });
      await student.save();
    }

    console.log('Creating class...');
    const classData = new Class({
      name: 'CS101',
      department: 'Computer Science',
      semester: 3,
      teacher: teacher._id,
      subjects: ['Mathematics', 'Physics', 'Computer Networks'],
      studentCount: studentUsers.length
    });
    await classData.save();

    console.log('Database seeded successfully!');
    console.log('Demo credentials:');
    console.log('  Admin: admin@test.com / password123');
    console.log('  Teacher: teacher@test.com / password123');
    console.log('  Student: student1@test.com / password123');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

module.exports = seedDatabase;
