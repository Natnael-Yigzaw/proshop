import React from "react";
import { Pagination } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";

const Paginate = ({ pages, page, isAdmin = false, keyword = "" }) => {
  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPageNumbers = 5;

    for (let i = 1; i <= pages; i++) {
      const startEllipsis =
        page > Math.floor(maxPageNumbers / 2) + 1 && i === 2;
      const endEllipsis =
        page < pages - Math.floor(maxPageNumbers / 2) && i === pages - 1;

      if (
        i === 1 ||
        startEllipsis ||
        endEllipsis ||
        i === pages ||
        (i >= page - Math.floor(maxPageNumbers / 2) &&
          i <= page + Math.floor(maxPageNumbers / 2))
      ) {
        pageNumbers.push(
          <LinkContainer
            key={i}
            to={
              !isAdmin
                ? keyword
                  ? `/search/${keyword}/page/${i}`
                  : `/page/${i}`
                : `/admin/productlist/${i}`
            }
          >
            <Pagination.Item active={page === i}>{i}</Pagination.Item>
          </LinkContainer>
        );
      } else if (
        (i === 2 && page <= Math.floor(maxPageNumbers / 2) + 1) ||
        (i === pages - 1 && page >= pages - Math.floor(maxPageNumbers / 2))
      ) {
        pageNumbers.push(<Pagination.Ellipsis key={i} />);
      }
    }

    return pageNumbers;
  };

  return (
    <div className="d-flex justify-content-center">
      <Pagination>
        {page > 1 && (
          <LinkContainer
            to={
              !isAdmin
                ? keyword
                  ? `/search/${keyword}/page/${page - 1}`
                  : `/page/${page - 1}`
                : `/admin/productlist/${page - 1}`
            }
          >
            <Pagination.Prev />
          </LinkContainer>
        )}

        {renderPageNumbers()}

        {page < pages && (
          <LinkContainer
            to={
              !isAdmin
                ? keyword
                  ? `/search/${keyword}/page/${page + 1}`
                  : `/page/${page + 1}`
                : `/admin/productlist/${page + 1}`
            }
          >
            <Pagination.Next />
          </LinkContainer>
        )}
      </Pagination>
    </div>
  );
};

export default Paginate;
