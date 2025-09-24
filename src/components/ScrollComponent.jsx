import styled from "styled-components";

const Wrapper = styled.div`
  overflow-y: scroll;
  &::-webkit-scrollbar {
    width: 5px;
    background-color: transparent;
  }
  overflow-x: scroll;
  &::-webkit-scrollbar {
    height: 5px;
    background-color: transparent;
  }
  &::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background: gray;
  }
  &::-webkit-scrollbar-track {
    border-radius: 10px;
    background: transparent;
  }
`;

export default Wrapper;
