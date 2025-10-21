<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8" isELIgnored="false" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<c:set var="contextPath" value="${pageContext.request.contextPath}" />
<%
  request.setCharacterEncoding("UTF-8");
%>

<div id="filter-box">
  <button onclick="applyFilter('all')">전체</button>
  <button onclick="applyFilter('unchecked')">미체크</button>
  <button onclick="applyFilter('checked')">완료</button>
</div>

<ul id="todo-list">
  <li class="items">
   <span><input type="checkbox" class="check-line">리액트 공부하기</span>
   <span>
    <span class="priority-medium">중간</span>
    <button type="button" class="del">삭제</button>
   </span>
  </li>
  <li class="items">
    <span><input type="checkbox" class="check-line">useState 이해하기</span>
    <span>
     <span class="priority-medium">중간</span>
     <button type="button" class="del">삭제</button>
    </span>
  </li>
  <li class="items">
    <span><input type="checkbox" class="check-line">TodoList 만들기</span>
    <span>
     <span class="priority-medium">중간</span>
     <button type="button" class="del">삭제</button>
    </span>
  </li>
</ul>