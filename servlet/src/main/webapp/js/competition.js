let callBackLoadSport = () => {};
let callBackLoadCompetition = () => {};

const sportListLoader = new ElementLoader('selSpid', function () {
    return '/SportList';
}, function () {
    callBackLoadSport();
    loadCompetitionList();
});

const competitionListLoader = new ElementLoader('selCid', function () {
    const spid = document.getElementById('selSpid').value;
    return !isEmptyOrNull(spid) ? `/CompetitionList?spid=${spid}` : null;
}, function () { callBackLoadCompetition(); });

function loadSportList() {
    sportListLoader.loadElement();
}

function loadCompetitionList() {
    competitionListLoader.loadElement();
}
