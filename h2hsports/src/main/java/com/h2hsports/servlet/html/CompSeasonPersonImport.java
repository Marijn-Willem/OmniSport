package com.h2hsports.servlet.html;

import com.sports.logic.calculation.DbCalculation;

import jakarta.servlet.http.HttpServletRequest;
import java.sql.SQLException;
import java.sql.Statement;

public class CompSeasonPersonImport extends com.sportservlet.html.SuperEntityImport {
    @Override
    protected String getOnClick(HttpServletRequest req) {
        int competitionId = Integer.parseInt(req.getParameter("cid"));
        int seasonId = Integer.parseInt(req.getParameter("sid"));

        return "processImport(" + competitionId + ", " + seasonId + ");";
    }

    @Override
    protected void initProperties(HttpServletRequest req) {
        jsList.add("general");
        jsSpecificList.add("compseasonperson");

        cssList.add("styling");
    }

    @Override
    public String getReturnPath(Statement stat, HttpServletRequest req) throws SQLException {
        return "CompSeasonPortal?spid=" + new DbCalculation(stat).getSportId(competitionId) + "&" +
                compSeasonUrlParameters;
    }

    @Override
    public void initSpecificProperties(HttpServletRequest req) {}
}
