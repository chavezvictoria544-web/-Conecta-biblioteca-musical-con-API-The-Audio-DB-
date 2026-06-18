import styled from "styled-components";
import { Link } from "react-router-dom";

export const Main = styled.main`
  max-width: 900px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.large};
`;

export const BackLink = styled(Link)`
  display: inline-block;
  margin-bottom: ${({ theme }) => theme.spacing.large};
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const DetailCard = styled.section`
  padding: ${({ theme }) => theme.spacing.large};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.large};
`;

export const DetailImage = styled.img`
  max-width: 350px;
  width: 100%;
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.large};
  border-radius: ${({ theme }) => theme.radius.medium};
`;

export const DetailTitle = styled.h1`
  color: ${({ theme }) => theme.colors.primary};
`;

export const DetailText = styled.p`
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.mutedText};
`;

export const Message = styled.p`
  text-align: center;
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