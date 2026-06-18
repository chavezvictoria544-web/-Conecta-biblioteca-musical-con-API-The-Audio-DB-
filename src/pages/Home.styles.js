import styled from "styled-components";

export const Main = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xlarge} ${({ theme }) => theme.spacing.large};
`;

export const Title = styled.h1`
  margin-bottom: ${({ theme }) => theme.spacing.large};
  font-size: 48px;
  text-align: center;
  color: ${({ theme }) => theme.colors.text};

  @media (max-width: 600px) {
    font-size: 34px;
  }
`;

export const Message = styled.p`
  text-align: center;
  font-size: 18px;
  color: ${({ theme, $type }) =>
    $type === "error" ? theme.colors.error : theme.colors.mutedText};
`;

export const RetryButton = styled.button`
  display: block;
  margin: ${({ theme }) => theme.spacing.small} auto;
  padding: 10px 16px;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ theme }) => theme.colors.primary};
  border: none;
  border-radius: ${({ theme }) => theme.radius.small};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryDark};
  }
`;