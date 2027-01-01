
import React, { useEffect, useState } from 'react';

const Hello2 = () => {

  const [search, setSearch] = useState("");

  // Search Data Source
  const courses = [
    { id: 1, course: 'React', fees: 12000 },
    { id: 2, course: 'Python', fees: 22000 },
    { id: 3, course: 'Node.js', fees: 21000 }
  ];

  const [result, setResult] = useState([]);

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  useEffect(() => {

    const timer = setTimeout(() => {
      console.log("searching...");

      // Search logic
      setResult(
        courses.filter((courseObj) =>
          courseObj.course.toLowerCase().includes(search.toLowerCase())
        )
      );

    }, 500);

    return () => {
      console.log("Timer gets Stopped");
      clearTimeout(timer);
    };

  }, [search]);

  return (
    <div>
      <label>Search Courses:</label>

      <input
        type="text"
        name="search"
        value={search}
        onChange={handleSearch}
        placeholder="e.g React"
      />

      {result.length !== 0
        ? JSON.stringify(result)
        : <h2>No Data Available</h2>
      }

    </div>
  );
};

export default Hello2;
