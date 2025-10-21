<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8" isELIgnored="false" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<c:set var="contextPath" value="${pageContext.request.contextPath}" />
<%
  request.setCharacterEncoding("UTF-8");
%>

<div id="input-box">
 <input type="text" id="input-bar" placeholder="새 할 일 입력">
 <select id="select-bar">
    <option value="low">낮음</option>
    <option value="medium">중간</option>
    <option value="high">높음</option>
 </select>
 <input type="button" id="add" onclick="addList()" value="추가">
</div>