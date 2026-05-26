import { courses, mscourses } from "../../lib/constants";

const CourseList = () => {
  const ugCourses = courses.filter((course) => course.type === "UG");
  const pgCourses = courses.filter((course) => course.type === "PG");

  const maxLength = Math.max(ugCourses.length, pgCourses.length);

  const msugCourses = mscourses.filter((course) => course.type === "UG");
  const mspgCourses = mscourses.filter((course) => course.type === "PG");

  const msmaxLength = Math.max(msugCourses.length, mspgCourses.length);

  return (
    <section className='course-container'>
      <div>
        <h2>Bharathidasan Unversity Courses</h2>
        <div className="course-container">
          <table className="course-table">
            <thead>
              <tr>
                <th>UG Courses</th>
                <th>PG Courses</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: maxLength }).map((_, index) => (
                <tr key={index}>
                  <td>{ugCourses[index]?.name || ""}</td>
                  <td style={{whiteSpace:"pre-line"}}>{pgCourses[index]?.name || ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2>Manonmaniam Unversity Courses</h2>
        <div className="course-container">
          <table className="course-table">
            <thead>
              <tr>
                <th>UG Courses</th>
                <th>PG Courses</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: msmaxLength }).map((_, index) => (
                <tr key={index}>
                  <td>{msugCourses[index]?.name || ""}</td>
                  <td>{mspgCourses  [index]?.name || ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default CourseList;
