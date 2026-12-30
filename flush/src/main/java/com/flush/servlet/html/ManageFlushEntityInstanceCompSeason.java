package com.flush.servlet.html;

import java.io.IOException;
import java.io.Writer;

public class ManageFlushEntityInstanceCompSeason extends ManageFlushEntityInstanceNonCompSeason {
    @Override
    void writeSpecificFields(Writer w) throws IOException {
        w.append("<select id=\"selSpid\" onchange=\"loadCompetitionList();\">\n</select><br/>\n");
        w.append("<select id=\"selCid\" onchange=\"loadSeasonList();\">\n</select><br/>\n");
        w.append("<select id=\"selSid\">\n</select><br/>\n");
    }
}
