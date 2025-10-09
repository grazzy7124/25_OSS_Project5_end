import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const EmpDetail = () => {
  const { empid } = useParams();
  const [empdata, setEmpdata] = useState({});

  useEffect(() => {
    fetch("http://localhost:3000/book/" + empid)
      .then((res) => {
        return res.json();
      })
      .then((resp) => {
        setEmpdata(resp);
      })
      .catch((err) => {
        console.log(err.message);
      });
  }, []);
  return (
    <div>
      <div className="card" style={{ textAlign: "left" }}>
        <div className="card-title">
          <h2>Employee Create</h2>
        </div>
        <div className="card-body"></div>
        {empdata && (
          <div>
            <h2>
              책 제목 : <b>{empdata.title}</b> ({empdata.id})
            </h2>
            <h5>
              저자 : <b>{empdata.authorName}</b>
            </h5>
            <h5>
              출판사 : <b>{empdata.publisherName}</b>
            </h5>
            <h5>
              언어 : <b>{empdata.language}</b>
            </h5>
            <h5>
              가격 : <b>{empdata.price}</b>
            </h5>
            <h5>
              출판연도 : <b>{empdata.year}</b>
            </h5>
            <Link className="btn btn-danger" to="/">
              Back to List
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmpDetail;
