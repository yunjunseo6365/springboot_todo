<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8" isELIgnored="false" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<c:set var="contextPath" value="${pageContext.request.contextPath}" />
<%
  request.setCharacterEncoding("UTF-8");
%>

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Home</title>
    <link rel="stylesheet" type="text/css" href="${contextPath}/static/css/style.css" />
</head>
<body>
      <div id="content">
      <h1>할 일 목록</h1>
            <div id="todo-container">
             <jsp:include page="member/addForm.jsp" />
             <jsp:include page="member/listForm.jsp" />
            </div>
      </div>
      <script src="${contextPath}/static/js/todo.js"></script>
</body>
</html>