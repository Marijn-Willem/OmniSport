package com.flush.servlet.html;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.io.Writer;
import java.sql.Statement;

public class ManageFlushPersonSport extends ManageFlush {
    @Override
    public void initSpecificProperties(HttpServletRequest req) {
        jsList.add("competition");
        jsSpecificList.add("personsport");
    }

    @Override
    protected void writeBodyTag(Writer w) throws IOException {
        w.append("<body onload=\"loadSportList();\">\n");
    }

    @Override
    void processSpecific(Statement stat, HttpServletRequest req, HttpServletResponse res) throws IOException {
        Writer w = res.getWriter();

        w.append("<select id=\"selSpid\" onchange=\"loadCompetitionList();\">\n</select><br/>\n");
        w.append("<select id=\"selCid\" onchange=\"loadSeasonList();\">\n</select><br/>\n");
        w.append("<select id=\"selSid\" onchange=\"loadPersonSportList();\">\n</select><br/>\n");
        w.append("<select id=\"selPsid\">\n</select><br/>\n");
    }
}
