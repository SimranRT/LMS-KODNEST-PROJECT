import fs from 'fs';
import knex from 'knex';
import { env } from './env';
import { tables } from './tables';

const hasExplicitDatabaseConfig = () =>
  Boolean(
    process.env.DATABASE_URL ||
      process.env.DB_HOST ||
      process.env.DB_PORT ||
      process.env.DB_USER ||
      process.env.DB_PASSWORD ||
      process.env.DB_NAME
  );

const buildSslConfig = () => {
  if (!env.DB.SSL) return undefined;

  const sslConfig: {
    rejectUnauthorized: boolean;
    ca?: string;
  } = {
    rejectUnauthorized: false,
  };

  if (env.DB.SSL_CA_PATH) {
    sslConfig.ca = fs.readFileSync(env.DB.SSL_CA_PATH, 'utf8');
  }

  return sslConfig;
};

const buildConnectionConfig = () => {
  if (!env.DATABASE_URL) {
    return {
      host: env.DB.HOST,
      port: env.DB.PORT,
      user: env.DB.USER,
      password: env.DB.PASSWORD,
      database: env.DB.NAME,
      ssl: buildSslConfig(),
    };
  }

  const parsedUrl = new URL(env.DATABASE_URL);
  parsedUrl.searchParams.delete('ssl-mode');

  return {
    host: parsedUrl.hostname,
    port: Number(parsedUrl.port || env.DB.PORT),
    user: decodeURIComponent(parsedUrl.username),
    password: decodeURIComponent(parsedUrl.password),
    database: parsedUrl.pathname.replace(/^\//, '') || env.DB.NAME,
    ssl: buildSslConfig(),
  };
};

const seedSampleData = async () => {
  const existingSubjects = await db(tables.subjects).count<{ count: number }[]>({ count: '*' });
  const subjectCount = Number(existingSubjects[0]?.count ?? 0);

  if (subjectCount > 0) {
    return;
  }

  const sampleCourses = [
    {
      title: 'Java Programming Fundamentals',
      slug: 'java-programming-fundamentals',
      description:
        'Learn Java basics, object-oriented programming, and problem-solving with a structured beginner-friendly path.',
      is_published: true,
      sections: [
        {
          title: 'Java Basics',
          videos: [
            {
              title: 'Java Full Course',
              description: 'A complete Java beginner lesson covering syntax, basics, and the learning roadmap.',
              youtube_url: 'https://youtu.be/eIrMbAQSU34?si=xdmDFLWEd-lw7UZ8',
              duration_seconds: 1200,
            },
            {
              title: 'Variables and Data Types',
              description: 'Understand variables, primitive data types, and how values are stored in Java.',
              youtube_url: 'https://youtu.be/XyNpGRaq7s0?si=uCU6h6L8VLb0_KlS',
              duration_seconds: 1500,
            },
          ],
        },
        {
          title: 'Object Oriented Programming',
          videos: [
            {
              title: 'Classes and Objects',
              description: 'Build your understanding of classes, objects, and core OOP thinking in Java.',
              youtube_url: 'https://youtu.be/LpHfmr1CKEI?si=sZu9ExPP6HmIj7Fc',
              duration_seconds: 1800,
            },
            {
              title: 'Inheritance and Polymorphism',
              description: 'See how inheritance and polymorphism help structure scalable Java applications.',
              youtube_url: 'https://www.youtube.com/watch?v=Ej_02ICOIgs',
              duration_seconds: 1080,
            },
          ],
        },
      ],
    },
    {
      title: 'Python for Beginners',
      slug: 'python-for-beginners',
      description:
        'Start with Python syntax, loops, functions, and problem-solving through simple hands-on lessons.',
      is_published: true,
      sections: [
        {
          title: 'Python Essentials',
          videos: [
            {
              title: 'Python Full Playlist',
              description: 'A complete Python learning playlist for beginners, from setup to practical coding topics.',
              youtube_url: 'https://youtube.com/playlist?list=PLu0W_9lII9agwh1XjRt242xIpHhPT2llg&si=Gj1aAVAS2cMPJ-wf',
              duration_seconds: 1800,
            },
            {
              title: 'Conditions and Loops',
              description: 'Learn conditional logic and repetition using if statements, for loops, and while loops.',
              youtube_url: 'https://www.youtube.com/watch?v=kqtD5dpn9C8',
              duration_seconds: 1020,
            },
          ],
        },
        {
          title: 'Functions and Problem Solving',
          videos: [
            {
              title: 'Functions in Python',
              description: 'Create reusable code with functions, parameters, and return values.',
              youtube_url: 'https://www.youtube.com/watch?v=NSbOtYzIQI0',
              duration_seconds: 780,
            },
            {
              title: 'Practice with Small Programs',
              description: 'Apply Python basics to mini coding exercises and beginner-friendly problems.',
              youtube_url: 'https://www.youtube.com/watch?v=8ext9G7xspg',
              duration_seconds: 900,
            },
          ],
        },
      ],
    },
    {
      title: 'Machine Learning Foundations',
      slug: 'machine-learning-foundations',
      description:
        'Understand machine learning concepts, supervised learning, model evaluation, and practical intuition.',
      is_published: true,
      sections: [
        {
          title: 'ML Concepts',
          videos: [
            {
              title: 'Machine Learning Foundations Playlist',
              description: 'A structured machine learning foundation playlist that introduces core concepts progressively.',
              youtube_url: 'https://youtube.com/playlist?list=PLZ2ps__7DhBammhVmBE9f5eezTj2kDfTN&si=l5GxFRAJFXf3RWtK',
              duration_seconds: 1800,
            },
            {
              title: 'Supervised vs Unsupervised Learning',
              description: 'Compare the major machine learning paradigms with simple examples.',
              youtube_url: 'https://www.youtube.com/watch?v=1vsmaEfbnoE',
              duration_seconds: 780,
            },
          ],
        },
        {
          title: 'Evaluation and Next Steps',
          videos: [
            {
              title: 'Training, Testing, and Overfitting',
              description: 'Build intuition for model evaluation, train/test splits, and overfitting.',
              youtube_url: 'https://www.youtube.com/watch?v=0Lt9w-BxKFQ',
              duration_seconds: 840,
            },
            {
              title: 'How to Continue Learning ML',
              description: 'A practical roadmap for moving from ML theory into hands-on projects.',
              youtube_url: 'https://www.youtube.com/watch?v=KNAWp2S3w94',
              duration_seconds: 900,
            },
          ],
        },
      ],
    },
    {
      title: 'MERN Stack API Essentials',
      slug: 'mern-stack-api-essentials',
      description:
        'Learn the MERN stack workflow with focused lessons on Express, MongoDB, REST APIs, and backend project setup.',
      is_published: true,
      sections: [
        {
          title: 'MERN Backend Basics',
          videos: [
            {
              title: 'Learn The MERN Stack - Express & MongoDB REST API',
              description:
                'A practical introduction to building a REST API using Express, MongoDB, and the MERN stack workflow.',
              youtube_url: 'https://youtu.be/okGhie_1wPo?si=t_VGpoOU121wUNEX',
              duration_seconds: 1800,
            },
            {
              title: 'MERN Stack Project Walkthrough',
              description:
                'Continue building your backend understanding with a guided MERN stack development lesson.',
              youtube_url: 'https://youtu.be/RwSAODlohSY?si=OJfKIajdfJcNXiqp',
              duration_seconds: 1800,
            },
          ],
        },
      ],
    },
  ];

  for (const course of sampleCourses) {
    const [subjectId] = await db(tables.subjects).insert({
      title: course.title,
      slug: course.slug,
      description: course.description,
      is_published: course.is_published,
    });

    for (const [sectionIndex, section] of course.sections.entries()) {
      const [sectionId] = await db(tables.sections).insert({
        subject_id: subjectId,
        title: section.title,
        order_index: sectionIndex + 1,
      });

      for (const [videoIndex, video] of section.videos.entries()) {
        await db(tables.videos).insert({
          section_id: sectionId,
          title: video.title,
          description: video.description,
          youtube_url: video.youtube_url,
          order_index: videoIndex + 1,
          duration_seconds: video.duration_seconds,
        });
      }
    }
  }
};

export const db = knex({
  client: 'mysql2',
  connection: buildConnectionConfig(),
  pool: { min: 0, max: 7 },
});

export const initDB = async () => {
  if (!hasExplicitDatabaseConfig()) {
    console.warn('Database configuration not found. Skipping database initialization until .env is configured.');
    return;
  }

  try {
    // Users table
    if (!(await db.schema.hasTable(tables.users))) {
      await db.schema.createTable(tables.users, (table) => {
        table.bigIncrements('id').primary();
        table.string('email').unique().notNullable();
        table.string('password_hash').notNullable();
        table.string('name').notNullable();
        table.timestamps(true, true);
      });
    }

    // Subjects table
    if (!(await db.schema.hasTable(tables.subjects))) {
      await db.schema.createTable(tables.subjects, (table) => {
        table.increments('id').primary();
        table.string('title').notNullable();
        table.string('slug').unique().notNullable();
        table.text('description');
        table.boolean('is_published').defaultTo(false);
        table.timestamps(true, true);
      });
    }

    // Sections table
    if (!(await db.schema.hasTable(tables.sections))) {
      await db.schema.createTable(tables.sections, (table) => {
        table.increments('id').primary();
        table.integer('subject_id').unsigned().references('id').inTable(tables.subjects).onDelete('CASCADE');
        table.string('title').notNullable();
        table.integer('order_index').notNullable();
        table.timestamps(true, true);
        table.unique(['subject_id', 'order_index']);
      });
    }

    // Videos table
    if (!(await db.schema.hasTable(tables.videos))) {
      await db.schema.createTable(tables.videos, (table) => {
        table.increments('id').primary();
        table.integer('section_id').unsigned().references('id').inTable(tables.sections).onDelete('CASCADE');
        table.string('title').notNullable();
        table.text('description');
        table.string('youtube_url').notNullable();
        table.integer('order_index').notNullable();
        table.integer('duration_seconds');
        table.timestamps(true, true);
        table.unique(['section_id', 'order_index']);
      });
    }

    // Enrollments table
    if (!(await db.schema.hasTable(tables.enrollments))) {
      await db.schema.createTable(tables.enrollments, (table) => {
        table.increments('id').primary();
        table.bigInteger('user_id').unsigned().references('id').inTable(tables.users).onDelete('CASCADE');
        table.integer('subject_id').unsigned().references('id').inTable(tables.subjects).onDelete('CASCADE');
        table.timestamp('created_at').defaultTo(db.fn.now());
        table.unique(['user_id', 'subject_id']);
      });
    }

    // Video Progress table
    if (!(await db.schema.hasTable(tables.videoProgress))) {
      await db.schema.createTable(tables.videoProgress, (table) => {
        table.increments('id').primary();
        table.bigInteger('user_id').unsigned().references('id').inTable(tables.users).onDelete('CASCADE');
        table.integer('video_id').unsigned().references('id').inTable(tables.videos).onDelete('CASCADE');
        table.integer('last_position_seconds').defaultTo(0);
        table.boolean('is_completed').defaultTo(false);
        table.timestamp('completed_at');
        table.timestamps(true, true);
        table.unique(['user_id', 'video_id']);
      });
    }

    // Refresh Tokens table
    if (!(await db.schema.hasTable(tables.refreshTokens))) {
      await db.schema.createTable(tables.refreshTokens, (table) => {
        table.increments('id').primary();
        table.bigInteger('user_id').unsigned().references('id').inTable(tables.users).onDelete('CASCADE');
        table.string('token_hash').notNullable();
        table.timestamp('expires_at').notNullable();
        table.timestamp('revoked_at');
        table.timestamp('created_at').defaultTo(db.fn.now());
        table.index(['user_id', 'token_hash']);
      });
    }

    console.log('MySQL Database initialized successfully');
    await seedSampleData();
    console.log('Sample LMS courses are ready');
  } catch (error) {
    console.error('Database initialization error:', error);
  }
};
