import { useParams } from "react-router-dom";

export default function Hello() {
  const { fname, lname } = useParams(); // ดึง fname และ lname จาก URL
  return (
    <>
      <h1>Hello</h1>
      {fname && lname ? (
        <p>
          Name: {fname} {lname}
        </p>
      ) : (
        <p>No name provided</p>
      )}
    </>
  );
}