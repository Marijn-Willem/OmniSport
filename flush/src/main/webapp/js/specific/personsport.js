const seasonLoader = new ElementLoader('selSid', function () {
    const cid = document.getElementById('selCid').value;
    return !isEmptyOrNull(cid) ? '/SeasonList?cid=' + cid : null;
}, loadPersonSportList);

const personSportLoader = new ElementLoader('selPsid', function () {
    const cid = document.getElementById('selCid').value;
    const sid = document.getElementById('selSid').value;

    return !isEmptyOrNull(cid) && !isEmptyOrNull(sid) ? '/CompSeasonPersonSportList?cid=' + cid + '&sid=' + sid : null;
}, null);

callBackLoadCompetition = () =>  {
    removeOptions('selCid', opt => opt.className === 'h2hd');
    loadSeasonList();
};

function getFlushUrl() {
    const cid = document.getElementById('selCid').value;
    const sid = document.getElementById('selSid').value;
    const psid = document.getElementById('selPsid').value;

    return !isEmptyOrNull(cid) && !isEmptyOrNull(sid) && !isEmptyOrNull(psid) ?
        '/FlushPersonSport?cid=' + cid + '&sid=' + sid + '&psid=' + psid : null;
}

function loadSeasonList() {
    seasonLoader.loadElement();
}

function loadPersonSportList() {
    personSportLoader.loadElement();
}
