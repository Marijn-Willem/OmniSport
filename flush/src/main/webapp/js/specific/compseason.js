const seasonLoader = new ElementLoader('selSid', function () {
    const cid = document.getElementById('selCid').value;
    return !isEmptyOrNull(cid) ? '/SeasonList?cid=' + cid : null;
}, null);

callBackLoadCompetition = () => loadSeasonList();

function getFlushUrl() {
    const cid = document.getElementById('selCid').value;
    const sid = document.getElementById('selSid').value;

    return !isEmptyOrNull(cid) && !isEmptyOrNull(sid) ? '/FlushCompSeason?cid=' + cid + '&sid=' + sid : null;
}

function init() {
    loadSportList();
}

function loadSeasonList() {
    seasonLoader.loadElement();
}
