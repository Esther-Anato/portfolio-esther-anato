const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navToggle.textContent = isOpen ? '✕' : '☰';
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = '☰';
    });
  });

  // ---- Skills tilted cards ----
  const ICONS = {
    laravel:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjZjA1MTNmIiBkPSJNMjcuMjcxLjExYy0uMi4wNzgtNS44MiAzLjI4LTEyLjQ4NyA3LjExMi04LjA3OCA0LjY0NC0xMi4yMjcgNy4wOS0xMi40NDkgNy4zMi0uMTkuMjI1LS4zNC40ODItLjQzOC43Ni0uMTY3LjU2NC0uMTc5IDgyLjk4NS0uMDEgODMuNTc4LjA2MS4yMy4yNi41NjguNDQuNzU0LjQzNi40NiA0OC42NjQgMjguMTkgNDkuMjUgMjguMzI0LjI3Mi4wNjUuNTc3LjA1NC44OC0uMDMuNjU4LS4xNjUgNDguNzYtMjcuODM0IDQ5LjE4OC0yOC4yODYuMTc1LS4xOTUuMzc1LS41MzIuNDQtLjc2MS4wODQtLjI3My4xMTUtNC41OC4xMTUtMTMuNjU1di0xMy4yNmwxMS43MjYtNi43MzVjMTEuMDU2LTYuMzU3IDExLjczMy02Ljc1NSAxMi4wMTctNy4xOTFsLjI5LS40N1Y0My4yODdjMC0xNS41NDguMDMtMTQuNjczLS41ODUtMTUuMjM1LS4xNjUtLjE0Ni01Ljc5OC0zLjQzMy0xMi41My03LjMxTDEwMC44OSAxMy43MWgtMS4zNTlsLTExLjk2MyA2Ljg3Yy02LjU4NiAzLjc4OC0xMi4xODQgNy4wMjctMTIuNDU3IDcuMjAzLS4yNzIuMTgtLjU5Ny41MTItLjczLjc1M2wtLjI0Mi40MTctLjA1NCAxMy40NTUtLjA0OCAxMy40Ni05Ljg3OSA1LjY5Yy01LjQzNCAzLjEyNC05Ljk1NyA1LjcxLTEwLjA1MyA1LjczNC0uMTc1LjA0OS0uMTg3LTEuMjMyLS4xODctMjUuOTY2VjE1LjI5M2wtLjI2LS40NDdjLS4zMjYtLjU0NSAxLjEzNi4zMjQtMTMuNTQ0LTguMTE0QzI3LjgwMy0uMzQ4IDI4LjA5OC0uMiAyNy4yNy4xMXptMTEuMzE3IDEwLjMwN2M1LjE1IDIuOTU1IDkuMzY0IDUuNCA5LjM2NCA1LjQzIDAgLjAzMS00LjUxNiAyLjY0MS0xMC4wMzUgNS44MTNsLTEwLjA0MSA1Ljc2NS0xMC4wMjMtNS43NjRjLTUuNTA3LTMuMTczLTEwLjAyLTUuNzgzLTEwLjAyLTUuODE0IDAtLjAzIDQuNTA1LTIuNjQgMTAuMDEzLTUuODA1bDkuOTk5LTUuNzUyLjY5LjM3NmMzLjM1NyAxLjkwNyA2LjcwOCAzLjgyNCAxMC4wNTMgNS43NTF6bTcxLjY2OCAxMy4yNjFjNS40MjIgMy4xMjIgOS45MDggNS43MDIgOS45NSA1Ljc0NC4xMTQuMTAzLTE5Ljc3NCAxMS41MzUtMjAuMDQ2IDExLjUyMy0uMjcyLS4wMDgtMTkuOTE1LTExLjMzNS0xOS45MDctMTEuNDczLjAxLS4xNTcgMTkuNzczLTExLjUyNyAxOS45NzMtMTEuNDk2LjA5MS4wMjIgNC42MDcgMi41OSAxMC4wMyA1LjcwMnpNMTYuMyAyNS4zMjhsOS41NTggNS41MDMuMDU1IDI3LjI0Ny4wNSAyNy4yNTIuMjMzLjM2OGMuMTIyLjE5NC4zNTIuNDU5LjUyLjU4MS4xNTguMTE1IDUuNDc3IDMuMTQ2IDExLjgxOCA2LjcyNGwxMS41MiA2LjUwNnYxMS41MjdjMCA2LjMyNi0uMDQzIDExLjUxNi0uMDk3IDExLjUxNi0uMDQxIDAtMTAtNS42OTktMjIuMTI0LTEyLjY3Nkw1Ljc5MyA5Ny4yMDFsLS4wMy0zOC45NjYtLjAxOS0zOC45NTQuNDkuMjcxYy4yODMuMTUgNC44MDcgMi43NDggMTAuMDY1IDUuNzc1em0zMy43NTQgMTkuMTh2MjUuMTA5bC0uMzg3LjI1M2MtLjUyNS4zMzItMTkuNjY3IDExLjMzNS0xOS43MzIgMTEuMzM1LS4wMyAwLS4wNTQtMTEuMzM2LS4wNTQtMjUuMTkzbC4wMTItMjUuMTgyIDEwLTUuNzUyYzUuNDk5LTMuMTY1IDEwLjAzNC01LjczMyAxMC4wODgtNS43MTQuMDM5LjAyNC4wNzMgMTEuMzQuMDczIDI1LjE0NHptMzguMTUtNS43NzUgMTAuMDIzIDUuNzYzVjU1LjkyYzAgMTAuODM4LS4wMTEgMTEuNDItLjE3NiAxMS4zNTctLjEwNy0uMDQxLTQuNjQyLTIuNjQtMTAuMDgzLTUuNzc0bC05LjkxLTUuNjl2LTExLjQyYzAtNi4yODcuMDMyLTExLjQyNC4wNjItMTEuNDI0LjA0MyAwIDQuNTc3IDIuNTkyIDEwLjA4NCA1Ljc2NHptMzQuMTY0IDUuNTg3YzAgNi4yNTQtLjA0MiAxMS40MTItLjA4NCAxMS40NjItLjA3Mi4xMTUtMTkuODk2IDExLjUzOC0yMC4wMjIgMTEuNTM4LS4wMzEgMC0uMDYyLTUuMTM1LS4wNjItMTEuNDIzdi0xMS40MmwxMC01Ljc1NmM1LjUwNy0zLjE2IDEwLjA0Mi01Ljc1MiAxMC4wODQtNS43NTIuMDUzIDAgLjA4NCA1LjEwNS4wODQgMTEuMzUxek05NS45OTMgNzAuOTMzIDUyLjAwNSA5Ni4wNCAzMi4wNTYgODQuNjkzUzc2IDU5LjI3NyA3Ni4xNzYgNTkuMzQzem0yLjIxNSAxNC44MjctLjAzNCAxMS40NDItMjIuMDI4IDEyLjY3NmMtMTIuMTIgNi45NzYtMjIuMDgyIDEyLjY3NS0yMi4xMzIgMTIuNjc1LS4wNTMgMC0uMDk1LTQuNjU4LS4wOTUtMTEuNTE2Vjk5LjUxbDIyLjA4LTEyLjU5MmMxMi4xMzItNi45MjMgMjIuMTAxLTEyLjU5IDIyLjE1NC0xMi42MDIuMDQzIDAgLjA2MiA1LjE0OC4wNTQgMTEuNDQzeiIvPjwvc3ZnPgo=", react:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48ZyBmaWxsPSIjNjFEQUZCIj48Y2lyY2xlIGN4PSI2NCIgY3k9IjY0IiByPSIxMS40Ii8+PHBhdGggZD0iTTEwNy4zIDQ1LjJjLTIuMi0uOC00LjUtMS42LTYuOS0yLjMuNi0yLjQgMS4xLTQuOCAxLjUtNy4xIDIuMS0xMy4yLS4yLTIyLjUtNi42LTI2LjEtMS45LTEuMS00LTEuNi02LjQtMS42LTcgMC0xNS45IDUuMi0yNC45IDEzLjktOS04LjctMTcuOS0xMy45LTI0LjktMTMuOS0yLjQgMC00LjUuNS02LjQgMS42LTYuNCAzLjctOC43IDEzLTYuNiAyNi4xLjQgMi4zLjkgNC43IDEuNSA3LjEtMi40LjctNC43IDEuNC02LjkgMi4zQzguMiA1MCAxLjQgNTYuNiAxLjQgNjRzNi45IDE0IDE5LjMgMTguOGMyLjIuOCA0LjUgMS42IDYuOSAyLjMtLjYgMi40LTEuMSA0LjgtMS41IDcuMS0yLjEgMTMuMi4yIDIyLjUgNi42IDI2LjEgMS45IDEuMSA0IDEuNiA2LjQgMS42IDcuMSAwIDE2LTUuMiAyNC45LTEzLjkgOSA4LjcgMTcuOSAxMy45IDI0LjkgMTMuOSAyLjQgMCA0LjUtLjUgNi40LTEuNiA2LjQtMy43IDguNy0xMyA2LjYtMjYuMS0uNC0yLjMtLjktNC43LTEuNS03LjEgMi40LS43IDQuNy0xLjQgNi45LTIuMyAxMi41LTQuOCAxOS4zLTExLjQgMTkuMy0xOC44cy02LjgtMTQtMTkuMy0xOC44ek05Mi41IDE0LjdjNC4xIDIuNCA1LjUgOS44IDMuOCAyMC4zLS4zIDIuMS0uOCA0LjMtMS40IDYuNi01LjItMS4yLTEwLjctMi0xNi41LTIuNS0zLjQtNC44LTYuOS05LjEtMTAuNC0xMyA3LjQtNy4zIDE0LjktMTIuMyAyMS0xMi4zIDEuMyAwIDIuNS4zIDMuNS45ek04MS4zIDc0Yy0xLjggMy4yLTMuOSA2LjQtNi4xIDkuNi0zLjcuMy03LjQuNC0xMS4yLjQtMy45IDAtNy42LS4xLTExLjItLjQtMi4yLTMuMi00LjItNi40LTYtOS42LTEuOS0zLjMtMy43LTYuNy01LjMtMTAgMS42LTMuMyAzLjQtNi43IDUuMy0xMCAxLjgtMy4yIDMuOS02LjQgNi4xLTkuNiAzLjctLjMgNy40LS40IDExLjItLjQgMy45IDAgNy42LjEgMTEuMi40IDIuMiAzLjIgNC4yIDYuNCA2IDkuNiAxLjkgMy4zIDMuNyA2LjcgNS4zIDEwLTEuNyAzLjMtMy40IDYuNi01LjMgMTB6bTguMy0zLjNjMS41IDMuNSAyLjcgNi45IDMuOCAxMC4zLTMuNC44LTcgMS40LTEwLjggMS45IDEuMi0xLjkgMi41LTMuOSAzLjYtNiAxLjItMi4xIDIuMy00LjIgMy40LTYuMnpNNjQgOTcuOGMtMi40LTIuNi00LjctNS40LTYuOS04LjMgMi4zLjEgNC42LjIgNi45LjIgMi4zIDAgNC42LS4xIDYuOS0uMi0yLjIgMi45LTQuNSA1LjctNi45IDguM3ptLTE4LjYtMTVjLTMuOC0uNS03LjQtMS4xLTEwLjgtMS45IDEuMS0zLjMgMi4zLTYuOCAzLjgtMTAuMyAxLjEgMiAyLjIgNC4xIDMuNCA2LjEgMS4yIDIuMiAyLjQgNC4xIDMuNiA2LjF6bS03LTI1LjVjLTEuNS0zLjUtMi43LTYuOS0zLjgtMTAuMyAzLjQtLjggNy0xLjQgMTAuOC0xLjktMS4yIDEuOS0yLjUgMy45LTMuNiA2LTEuMiAyLjEtMi4zIDQuMi0zLjQgNi4yek02NCAzMC4yYzIuNCAyLjYgNC43IDUuNCA2LjkgOC4zLTIuMy0uMS00LjYtLjItNi45LS4yLTIuMyAwLTQuNi4xLTYuOS4yIDIuMi0yLjkgNC41LTUuNyA2LjktOC4zem0yMi4yIDIxbC0zLjYtNmMzLjguNSA3LjQgMS4xIDEwLjggMS45LTEuMSAzLjMtMi4zIDYuOC0zLjggMTAuMy0xLjEtMi4xLTIuMi00LjItMy40LTYuMnpNMzEuNyAzNWMtMS43LTEwLjUtLjMtMTcuOSAzLjgtMjAuMyAxLS42IDIuMi0uOSAzLjUtLjkgNiAwIDEzLjUgNC45IDIxIDEyLjMtMy41IDMuOC03IDguMi0xMC40IDEzLTUuOC41LTExLjMgMS40LTE2LjUgMi41LS42LTIuMy0xLTQuNS0xLjQtNi42ek03IDY0YzAtNC43IDUuNy05LjcgMTUuNy0xMy40IDItLjggNC4yLTEuNSA2LjQtMi4xIDEuNiA1IDMuNiAxMC4zIDYgMTUuNi0yLjQgNS4zLTQuNSAxMC41LTYgMTUuNUMxNS4zIDc1LjYgNyA2OS42IDcgNjR6bTI4LjUgNDkuM2MtNC4xLTIuNC01LjUtOS44LTMuOC0yMC4zLjMtMi4xLjgtNC4zIDEuNC02LjYgNS4yIDEuMiAxMC43IDIgMTYuNSAyLjUgMy40IDQuOCA2LjkgOS4xIDEwLjQgMTMtNy40IDcuMy0xNC45IDEyLjMtMjEgMTIuMy0xLjMgMC0yLjUtLjMtMy41LS45ek05Ni4zIDkzYzEuNyAxMC41LjMgMTcuOS0zLjggMjAuMy0xIC42LTIuMi45LTMuNS45LTYgMC0xMy41LTQuOS0yMS0xMi4zIDMuNS0zLjggNy04LjIgMTAuNC0xMyA1LjgtLjUgMTEuMy0xLjQgMTYuNS0yLjUuNiAyLjMgMSA0LjUgMS40IDYuNnptOS0xNS42Yy0yIC44LTQuMiAxLjUtNi40IDIuMS0xLjYtNS0zLjYtMTAuMy02LTE1LjYgMi40LTUuMyA0LjUtMTAuNSA2LTE1LjUgMTMuOCA0IDIyLjEgMTAgMjIuMSAxNS42IDAgNC43LTUuOCA5LjctMTUuNyAxMy40eiIvPjwvZz48L3N2Zz4=", mysql:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjMDA2MThBIiBkPSJNMTE3LjY4OCA5OC4yNDJjLTYuOTczLS4xOTEtMTIuMjk3LjQ2MS0xNi44NTIgMi4zNzktMS4yOTMuNTQ3LTMuMzU1LjU1OS0zLjU2NiAyLjE4LjcxMS43NDYuODIgMS44NTkgMS4zODcgMi43NzcgMS4wODYgMS43NTQgMi45MjIgNC4xMTMgNC41NTkgNS4zNTIgMS43ODkgMS4zNDggMy42MzMgMi43OTMgNS41NTEgMy45NjEgMy40MTQgMi4wODIgNy4yMjMgMy4yNyAxMC41MDQgNS4zNTIgMS45MzggMS4yMyAzLjg1OSAyLjc3NyA1Ljc1IDQuMTY0LjkzNC42ODQgMS41NjMgMS43NSAyLjc3MyAyLjE4di0uMTk1Yy0uNjM3LS44MTItLjgwMS0xLjkzLTEuMzg3LTIuNzc3bC0yLjU3OC0yLjU3OGMtMi41Mi0zLjM0NC01LjcxOS02LjI4MS05LjExNy04LjcxOS0yLjcxMS0xLjk0OS04Ljc4MS00LjU3OC05LjkxLTcuNzNsLS4xOTktLjE5OWMxLjkyMi0uMjE5IDQuMTcyLS45MTQgNS45NDktMS4zOTEgMi45OC0uNzk3IDUuNjQ1LS41OSA4LjcxOS0xLjM4N2w0LjE2NC0xLjE4N3YtLjc5M2MtMS41NTUtMS41OTQtMi42NjQtMy43MDctNC4zNTktNS4xNTItNC40NDEtMy43ODEtOS4yODUtNy41NTUtMTQuMjczLTEwLjcwMy0yLjc2Ni0xLjc0Ni02LjE4NC0yLjg4My05LjExNy00LjM2My0uOTg4LS40OTYtMi43MTktLjc1OC0zLjM3MS0xLjU4Ni0xLjUzOS0xLjk2MS0yLjM3OS00LjQ0OS0zLjU2Ni02LjczOC0yLjQ4OC00Ljc5My00LjkzLTEwLjAyMy03LjEzNy0xNS4wNjYtMS41MDQtMy40MzctMi40ODQtNi44MjgtNC4zNTktOS45MS05LTE0Ljc5Ny0xOC42ODctMjMuNzMtMzMuNjk1LTMyLjUwOC0zLjE5NS0xLjg2Ny03LjAzOS0yLjYwNS0xMS4xMDItMy41N2wtNi41NDMtLjM5NWMtMS4zMzItLjU1NS0yLjcxNS0yLjE4NC0zLjk2NS0yLjk3N0MxNi45NzcgMy41MiA0LjIyMy0zLjMxMi41MzkgNS42NzItMS43ODUgMTEuMzQgNC4wMTYgMTYuODcxIDYuMDkgMTkuNzQ2YzEuNDU3IDIuMDEyIDMuMzIgNC4yNzMgNC4zNTkgNi41MzkuNjg4IDEuNDkyLjgwNSAyLjk4NCAxLjM5MSA0LjU1OSAxLjQzOCAzLjg4MyAyLjY5NSA4LjEwOSA0LjU1OSAxMS42OTUuOTQxIDEuODE2IDEuOTggMy43MjcgMy4xNzIgNS4zNTIuNzI3Ljk5NiAxLjk4IDEuNDM4IDIuMTggMi45NzMtMS4yMjcgMS43MTUtMS4yOTcgNC4zNzUtMS45ODQgNi41NDMtMy4wOTggOS43Ny0xLjkyNiAyMS45MSAyLjU3OCAyOS4xMzcgMS4zODMgMi4yMjMgNC42NDEgNi45OCA5LjExNyA1LjE1NiAzLjkxOC0xLjU5OCAzLjA0My02LjUzOSA0LjE2NC0xMC45MDIuMjU0LS45ODguMDk4LTEuNzE1LjU5NC0yLjM3OXYuMTk5bDMuNTcgNy4xMzNjMi42NDEgNC4yNTQgNy4zMjQgOC42OTkgMTEuMjk3IDExLjY5OSAyLjA1OSAxLjU1NSAzLjY4IDQuMjQyIDYuMzQ0IDUuMTUydi0uMTk5aC0uMTk5Yy0uNTE2LS44MDUtMS4zMjQtMS4xMzctMS45OC0xLjc4MS0xLjU1MS0xLjUyMy0zLjI3Ny0zLjQxNC00LjU1OS01LjE1Ni0zLjYxMy00LjkwMi02LjgwNS0xMC4yNy05LjcxMS0xNS44NTUtMS4zOTEtMi42NjgtMi41OTgtNS42MDktMy43Ny04LjMyNC0uNDUzLTEuMDQ3LS40NDUtMi42MzMtMS4zODctMy4xNzItMS4yODEgMS45ODgtMy4xNzIgMy41OTgtNC4xNjQgNS45NDUtMS41ODIgMy43NTQtMS43ODkgOC4zMzYtMi4zNzUgMTMuMDgyLS4zNDguMTI1LS4xOTUuMDM5LS4zOTguMTk5LTIuNzYyLS42NjgtMy43My0zLjUwOC00Ljc1OC01Ljk0OS0yLjU5NC02LjE2NC0zLjA3OC0xNi4wOS0uNzkzLTIzLjE5MS41OS0xLjgzNiAzLjI2Mi03LjYxNyAyLjE4LTkuMzE2LS41MTYtMS42OTEtMi4yMTktMi42NzItMy4xNzItMy45NjUtMS4xOC0xLjU5OC0yLjM1NS0zLjcwMy0zLjE3Mi01LjU1MS0yLjEyNS00LjgwNS0zLjExMy0xMC4yMDMtNS4zNTItMTUuMDYyLTEuMDctMi4zMjQtMi44NzUtNC42NzYtNC4zNTktNi43MzgtMS42NDUtMi4yODktMy40ODQtMy45NzctNC43NTgtNi43NDItLjQ1My0uOTg0LTEuMDY2LTIuNTU5LS4zOTgtMy41NjYuMjE1LS42ODQuNTE2LS45NjkgMS4xOTEtMS4xOTEgMS4xNDgtLjg4NyA0LjM1Mi4yOTcgNS41NDcuNzkzIDMuMTggMS4zMiA1LjgzMiAyLjU3OCA4LjUyNyA0LjM2MyAxLjI4OS44NTUgMi41OTggMi41MTIgNC4xNiAyLjk3M2gxLjc4NWMyLjc4OS42NDEgNS45MTQuMTk1IDguNTIzLjk4OCA0LjYwOSAxLjQwMiA4LjczOCAzLjU4MiAxMi40ODggNS45NDkgMTEuNDIyIDcuMjE1IDIwLjc2NiAxNy40OCAyNy4xNTYgMjkuNzM0IDEuMDI3IDEuOTczIDEuNDczIDMuODUyIDIuMzc5IDUuOTQ1IDEuODI0IDQuMjE5IDQuMTI1IDguNTU5IDUuOTQxIDEyLjY4OCAxLjgxNiA0LjExMyAzLjU4MiA4LjI3IDYuMTQ4IDExLjY5NSAxLjM0OCAxLjgwMSA2LjU1MSAyLjc2NiA4LjkxOCAzLjc2NiAxLjY2LjY5OSA0LjM3OSAxLjQzIDUuOTQ5IDIuMzc5IDMgMS44MDkgNS45MDYgMy45NjUgOC43MjMgNS45NDUgMS40MDIuOTkyIDUuNzMgMy4xNjggNS45NDUgNC45NTd6bS04OC42MDUtNzUuNTJjLTEuNDUzLS4wMjctMi40OC4xNTYtMy41NjYuMzk1di4xOTloLjE5NWMuNjk1IDEuNDIyIDEuOTE4IDIuMzQgMi43NzcgMy41NjZsMS45OCA0LjE2NC4xOTktLjE5NWMxLjIyNy0uODY3IDEuNzg5LTIuMjUgMS43ODEtNC4zNjMtLjQ5Mi0uNTItLjU2Mi0xLjE2NC0uOTkyLTEuNzg1LS41NjItLjgyNC0xLjY2LTEuMjg5LTIuMzc1LTEuOTh6bTAgMCIvPjwvc3ZnPgo=", php:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSJ1cmwoI2EpIiBkPSJNMCA2NGMwIDE4LjU5MyAyOC42NTQgMzMuNjY3IDY0IDMzLjY2NyAzNS4zNDYgMCA2NC0xNS4wNzQgNjQtMzMuNjY3IDAtMTguNTkzLTI4LjY1NS0zMy42NjctNjQtMzMuNjY3QzI4LjY1NCAzMC4zMzMgMCA0NS40MDcgMCA2NFoiLz48cGF0aCBmaWxsPSIjNzc3YmIzIiBkPSJNNjQgOTUuMTY3YzMzLjk2NSAwIDYxLjUtMTMuOTU1IDYxLjUtMzEuMTY3IDAtMTcuMjE0LTI3LjUzNS0zMS4xNjctNjEuNS0zMS4xNjdTMi41IDQ2Ljc4NiAyLjUgNjRjMCAxNy4yMTIgMjcuNTM1IDMxLjE2NyA2MS41IDMxLjE2N1oiLz48cGF0aCBkPSJNMzQuNzcyIDY3Ljg2NGMyLjc5MyAwIDQuODc3LS41MTUgNi4xOTYtMS41MyAxLjMwNi0xLjAwNiAyLjIwNy0yLjc0NyAyLjY4LTUuMTc1LjQ0LTIuMjcuMjcyLTMuODU0LS41LTQuNzEtLjc4OC0uODc0LTIuNDkzLTEuMzE3LTUuMDY3LTEuMzE3aC00LjQ2NGwtMi40NzMgMTIuNzMyek0yMC4xNzMgODMuNTQ3YS42OTQuNjk0IDAgMCAxLS42OC0uODI4bDYuNTU3LTMzLjczOGEuNjk1LjY5NSAwIDAgMSAuNjgtLjU2MWgxNC4xMzRjNC40NDIgMCA3Ljc0OCAxLjIwNiA5LjgyNyAzLjU4NSAyLjA4OCAyLjM5IDIuNzM0IDUuNzM0IDEuOTE3IDkuOTM1LS4zMzMgMS43MTEtLjkwNSAzLjMtMS43IDQuNzI0YTE1LjgxOCAxNS44MTggMCAwIDEtMy4xMjggMy45MmMtMS41MzEgMS40MzItMy4yNjQgMi40NzItNS4xNDcgMy4wODMtMS44NTIuNjA0LTQuMjMyLjkxLTcuMDcuOTFoLTUuNzI0bC0xLjYzNCA4LjQwOGEuNjk1LjY5NSAwIDAgMS0uNjgyLjU2MnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzQuMTkgNTUuODI2aDMuODkxYzMuMTA3IDAgNC4xODYuNjgyIDQuNTUzIDEuMDg5LjYwNy42NzQuNzIzIDIuMDk3LjMzMSA0LjExMi0uNDM5IDIuMjU3LTEuMjUzIDMuODU4LTIuNDIgNC43NTYtMS4xOTQuOTItMy4xMzggMS4zODYtNS43NzMgMS4zODZoLTIuNzg2bDIuMjA1LTExLjM0MnptNi42NzQtOC4xSDI2LjczMWExLjM5IDEuMzkgMCAwIDAtMS4zNjQgMS4xMjNMMTguODEgODIuNTg4YTEuMzkgMS4zOSAwIDAgMCAxLjM2MyAxLjY1M2g3LjM1YTEuMzkgMS4zOSAwIDAgMCAxLjM2My0xLjEyNGwxLjUyNS03Ljg0Nmg1LjE1MWMyLjkxMiAwIDUuMzY0LS4zMTggNy4yODctLjk0NCAxLjk3Ny0uNjQyIDMuNzk2LTEuNzMxIDUuNDA2LTMuMjM3YTE2LjUyMiAxNi41MjIgMCAwIDAgMy4yNTktNC4wODdjLjgzMS0xLjQ4NyAxLjQyOS0zLjE0NyAxLjc3NS00LjkzMS44Ni00LjQyMy4xNjEtNy45NjQtMi4wNzYtMTAuNTI0LTIuMjE2LTIuNTM3LTUuNjk4LTMuODIzLTEwLjM0OS0zLjgyM3pNMzAuMzAxIDY4LjU1N2g0LjQ3MWMyLjk2MyAwIDUuMTctLjU1NyA2LjYyLTEuNjc1IDEuNDUxLTEuMTE2IDIuNDI4LTIuOTggMi45MzgtNS41OTEuNDg1LTIuNTA4LjI2NC00LjI3Ny0uNjY1LTUuMzA4LS45MzEtMS4wMy0yLjc5MS0xLjU0Ni01LjU4NC0xLjU0NmgtNS4wMzZsLTIuNzQzIDE0LjEybTEwLjU2My0xOS40NDVjNC4yNTIgMCA3LjM1MyAxLjExNyA5LjMwMyAzLjM0OCAxLjk1IDIuMjMyIDIuNTM2IDUuMzQ3IDEuNzYgOS4zNDYtLjMyMiAxLjY0OC0uODYzIDMuMTU0LTEuNjI1IDQuNTE4LS43NjQgMS4zNjYtMS43NiAyLjYxNC0yLjk5MSAzLjc0Ny0xLjQ2OCAxLjM3My0zLjA5NyAyLjM1Mi00Ljg5MiAyLjkzNS0xLjc5NC41ODQtNC4wOC44NzUtNi44NTcuODc1aC02LjI5NmwtMS43NDMgOC45N2gtNy4zNWw2LjU1OC0zMy43MzloMTQuMTMzIi8+PHBhdGggZD0iTTY5LjQ1OSA3NC41NzdhLjY5NC42OTQgMCAwIDEtLjY4Mi0uODI3bDIuOS0xNC45MjhjLjI3Ny0xLjQyLjIwOS0yLjQzOC0uMTktMi44Ny0uMjQ1LS4yNjMtLjk3OS0uNzA0LTMuMTUtLjcwNGgtNS4yNTZsLTMuNjQ2IDE4Ljc2OGEuNjk1LjY5NSAwIDAgMS0uNjgzLjU2aC03LjI5YS42OTUuNjk1IDAgMCAxLS42ODMtLjgyNmw2LjU1OC0zMy43MzlhLjY5NS42OTUgMCAwIDEgLjY4Mi0uNTYxaDcuMjlhLjY5NS42OTUgMCAwIDEgLjY4My44MjZMNjQuNDEgNDguNDJoNS42NTNjNC4zMDcgMCA3LjIyNy43NTggOC45MjggMi4zMjEgMS43MzMgMS41OTMgMi4yNzUgNC4xNCAxLjYwOCA3LjU3M2wtMy4wNTEgMTUuNzAyYS42OTUuNjk1IDAgMCAxLS42ODIuNTZoLTcuNDA3eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik02NS4zMSAzOC43NTVoLTcuMjkxYTEuMzkgMS4zOSAwIDAgMC0xLjM2NCAxLjEyNGwtNi41NTcgMzMuNzM4YTEuMzkgMS4zOSAwIDAgMCAxLjM2MyAxLjY1NGg3LjI5MWExLjM5IDEuMzkgMCAwIDAgMS4zNjQtMS4xMjRsMy41MzctMTguMjA1aDQuNjgyYzIuMTY4IDAgMi42MjQuNDYzIDIuNjQxLjQ4NC4xMzIuMTQuMzA1Ljc5NS4wMTkgMi4yNjRsLTIuOSAxNC45MjdhMS4zOSAxLjM5IDAgMCAwIDEuMzY0IDEuNjU0aDcuNDA4YTEuMzkgMS4zOSAwIDAgMCAxLjM2My0xLjEyNGwzLjA1MS0xNS43Yy43MTUtMy42ODYuMTAzLTYuNDUtMS44Mi04LjIxNy0xLjgzNi0xLjY4Ni00LjkxLTIuNTA1LTkuMzk4LTIuNTA1aC00LjgxbDEuNDIxLTcuMzE1YTEuMzkgMS4zOSAwIDAgMC0xLjM2NC0xLjY1NXptMCAxLjM5LTEuNzQzIDguOTY4aDYuNDk2YzQuMDg3IDAgNi45MDcuNzE0IDguNDU3IDIuMTQgMS41NTMgMS40MjYgMi4wMTcgMy43MzUgMS4zOTggNi45M2wtMy4wNTIgMTUuNjk5aC03LjQwN2wyLjkwMS0xNC45MjhjLjMzLTEuNjk4LjIwOC0yLjg1Ni0uMzY1LTMuNDc0LS41NzMtLjYxNy0xLjc5My0uOTI2LTMuNjU4LS45MjZoLTUuODI5bC0zLjc1NiAxOS4zMjdINTEuNDZsNi41NTgtMzMuNzM5aDcuMjkyeiIvPjxwYXRoIGQ9Ik05Mi4xMzYgNjcuODY0YzIuNzkzIDAgNC44NzgtLjUxNSA2LjE5OC0xLjUzIDEuMzA0LTEuMDA2IDIuMjA2LTIuNzQ3IDIuNjc5LTUuMTc1LjQ0LTIuMjcuMjczLTMuODU0LS41LTQuNzEtLjc4OC0uODc0LTIuNDkzLTEuMzE3LTUuMDY3LTEuMzE3aC00LjQ2M2wtMi40NzUgMTIuNzMyek03Ny41NCA4My41NDdhLjY5NC42OTQgMCAwIDEtLjY4Mi0uODI4bDYuNTU3LTMzLjczOGEuNjk1LjY5NSAwIDAgMSAuNjgyLS41NjFIOTguMjNjNC40NDIgMCA3Ljc0OCAxLjIwNiA5LjgyNiAzLjU4NSAyLjA4OSAyLjM5IDIuNzM0IDUuNzM0IDEuOTE3IDkuOTM1YTE1Ljg3OCAxNS44NzggMCAwIDEtMS42OTkgNC43MjQgMTUuODM4IDE1LjgzOCAwIDAgMS0zLjEyOCAzLjkyYy0xLjUzIDEuNDMyLTMuMjY1IDIuNDcyLTUuMTQ3IDMuMDgzLTEuODUyLjYwNC00LjIzMi45MS03LjA3MS45MWgtNS43MjNsLTEuNjMzIDguNDA4YS42OTUuNjk1IDAgMCAxLS42ODMuNTYyeiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik05MS41NTUgNTUuODI2aDMuODkxYzMuMTA3IDAgNC4xODYuNjgyIDQuNTUyIDEuMDg5LjYxLjY3NC43MjQgMi4wOTcuMzMzIDQuMTEyLS40NCAyLjI1Ny0xLjI1NCAzLjg1OC0yLjQyMSA0Ljc1Ni0xLjE5NS45Mi0zLjEzOSAxLjM4Ni01Ljc3MyAxLjM4NmgtMi43ODZsMi4yMDQtMTEuMzQyem02LjY3NC04LjFIODQuMDk2YTEuMzkgMS4zOSAwIDAgMC0xLjM2MyAxLjEyM2wtNi41NTggMzMuNzM5YTEuMzkgMS4zOSAwIDAgMCAxLjM2NCAxLjY1M2g3LjM1YTEuMzkgMS4zOSAwIDAgMCAxLjM2My0xLjEyNGwxLjUyNS03Ljg0Nmg1LjE1YzIuOTExIDAgNS4zNjQtLjMxOCA3LjI4Ni0uOTQ0IDEuOTc4LS42NDIgMy43OTctMS43MzEgNS40MDgtMy4yMzhhMTYuNTIgMTYuNTIgMCAwIDAgMy4yNTgtNC4wODZjLjgzMi0xLjQ4NyAxLjQyOC0zLjE0NyAxLjc3NS00LjkzMS44Ni00LjQyMy4xNjItNy45NjQtMi4wNzYtMTAuNTI0LTIuMjE2LTIuNTM3LTUuNjk3LTMuODIzLTEwLjM1LTMuODIzek04Ny42NjYgNjguNTU3aDQuNDdjMi45NjQgMCA1LjE3LS41NTcgNi42MjItMS42NzUgMS40NS0xLjExNiAyLjQyOC0yLjk4IDIuOTM2LTUuNTkxLjQ4Ny0yLjUwOC4yNjYtNC4yNzctLjY2NS01LjMwOC0uOTMtMS4wMy0yLjc5MS0xLjU0Ni01LjU4My0xLjU0NmgtNS4wMzVabTEwLjU2My0xOS40NDVjNC4yNTEgMCA3LjM1NCAxLjExNyA5LjMwMyAzLjM0OCAxLjk1IDIuMjMyIDIuNTM3IDUuMzQ3IDEuNzU5IDkuMzQ2LS4zMiAxLjY0OC0uODYyIDMuMTU0LTEuNjI0IDQuNTE4LS43NjMgMS4zNjYtMS43NiAyLjYxNC0yLjk5MiAzLjc0Ny0xLjQ2NyAxLjM3My0zLjA5NyAyLjM1Mi00Ljg5MiAyLjkzNS0xLjc5My41ODQtNC4wNzguODc1LTYuODU2Ljg3NWgtNi4yOTVsLTEuNzQ1IDguOTdoLTcuMzVsNi41NTgtMzMuNzM5aDE0LjEzMyIvPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBpZD0iYSIgY3g9IjAiIGN5PSIwIiByPSIxIiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KDg0LjA0MTM2IDAgMCA4NC4wNDEzNiAzOC40MjYgNDIuMTY5KSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiNBRUIyRDUiLz48c3RvcCBvZmZzZXQ9Ii4zIiBzdG9wLWNvbG9yPSIjQUVCMkQ1Ii8+PHN0b3Agb2Zmc2V0PSIuNzUiIHN0b3AtY29sb3I9IiM0ODRDODkiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0ODRDODkiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48L3N2Zz4KCg==", tailwind:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBkPSJNNjQuMDA0IDI1LjYwMmMtMTcuMDY3IDAtMjcuNzMgOC41My0zMiAyNS41OTcgNi4zOTgtOC41MzEgMTMuODY3LTExLjczIDIyLjM5OC05LjU5NyA0Ljg3MSAxLjIxNCA4LjM1MiA0Ljc0NiAxMi4yMDcgOC42NkM3Mi44ODMgNTYuNjI5IDgwLjE0NSA2NCA5Ni4wMDQgNjRjMTcuMDY2IDAgMjcuNzMtOC41MzEgMzItMjUuNjAyLTYuMzk5IDguNTM2LTEzLjg2NyAxMS43MzUtMjIuMzk5IDkuNjAyLTQuODctMS4yMTUtOC4zNDctNC43NDYtMTIuMjA3LTguNjYtNi4yNy02LjM2Ny0xMy41My0xMy43MzgtMjkuMzk0LTEzLjczOHpNMzIuMDA0IDY0Yy0xNy4wNjYgMC0yNy43MyA4LjUzMS0zMiAyNS42MDJDNi40MDIgODEuMDY2IDEzLjg3IDc3Ljg2NyAyMi40MDIgODBjNC44NzEgMS4yMTUgOC4zNTIgNC43NDYgMTIuMjA3IDguNjYgNi4yNzQgNi4zNjcgMTMuNTM2IDEzLjczOCAyOS4zOTUgMTMuNzM4IDE3LjA2NiAwIDI3LjczLTguNTMgMzItMjUuNTk3LTYuMzk5IDguNTMxLTEzLjg2NyAxMS43My0yMi4zOTkgOS41OTctNC44Ny0xLjIxNC04LjM0Ny00Ljc0Ni0xMi4yMDctOC42NkM1NS4xMjggNzEuMzcxIDQ3Ljg2OCA2NCAzMi4wMDQgNjR6bTAgMCIgZmlsbD0iIzM4YmRmOCIvPjwvc3ZnPgo=",
    javascript:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjRjBEQjRGIiBkPSJNMS40MDggMS40MDhoMTI1LjE4NHYxMjUuMTg1SDEuNDA4eiIvPjxwYXRoIGZpbGw9IiMzMjMzMzAiIGQ9Ik0xMTYuMzQ3IDk2LjczNmMtLjkxNy01LjcxMS00LjY0MS0xMC41MDgtMTUuNjcyLTE0Ljk4MS0zLjgzMi0xLjc2MS04LjEwNC0zLjAyMi05LjM3Ny01LjkyNi0uNDUyLTEuNjktLjUxMi0yLjY0Mi0uMjI2LTMuNjY1LjgyMS0zLjMyIDQuNzg0LTQuMzU1IDcuOTI1LTMuNDAzIDIuMDIzLjY3OCAzLjkzOCAyLjIzNyA1LjA5MyA0LjcyNCA1LjQwMi0zLjQ5OCA1LjM5MS0zLjQ3NSA5LjE2My01Ljg3OS0xLjM4MS0yLjE0MS0yLjExOC0zLjEyOS0zLjAyMi00LjA0NS0zLjI0OS0zLjYyOS03LjY3Ni01LjQ5OC0xNC43NTYtNS4zNTVsLTMuNjg4LjQ3N2MtMy41MzQuODkzLTYuOTAyIDIuNzQ4LTguODc3IDUuMjM1LTUuOTI2IDYuNzI0LTQuMjM2IDE4LjQ5MiAyLjk3NSAyMy4zMzUgNy4xMDQgNS4zMzIgMTcuNTQgNi41NDUgMTguODczIDExLjUzMSAxLjI5NyA2LjEwNC00LjQ4NiA4LjA4LTEwLjIzNCA3LjM3OC00LjIzNi0uODgxLTYuNTkyLTMuMDM0LTkuMTM5LTYuOTQ5LTQuNjg4IDIuNzEzLTQuNjg4IDIuNzEzLTkuNTA4IDUuNDg1IDEuMTQzIDIuNDk5IDIuMzQ0IDMuNjMgNC4yNiA1Ljc5NSA5LjA2OCA5LjE5OCAzMS43NiA4Ljc0NiAzNS44My01LjE3Ni4xNjUtLjQ3OCAxLjI2MS0zLjY2Ni4zOC04LjU4MXpNNjkuNDYyIDU4Ljk0M0g1Ny43NTNsLS4wNDggMzAuMjcyYzAgNi40MzguMzMzIDEyLjM0LS43MTQgMTQuMTQ5LTEuNzEzIDMuNTU4LTYuMTUyIDMuMTE3LTguMTc1IDIuNDI3LTIuMDU5LTEuMDEyLTMuMTA2LTIuNDUxLTQuMzE5LTQuNDg1LS4zMzMtLjU4NC0uNTgzLTEuMDM2LS42NjctMS4wNzFsLTkuNTIgNS44M2MxLjU4MyAzLjI0OSAzLjkxNSA2LjA2OSA2LjkwMiA3LjkwMSA0LjQ2MiAyLjY3OCAxMC40NTkgMy40OTkgMTYuNzMxIDIuMDU5IDQuMDgyLTEuMTg5IDcuNjA0LTMuNjUyIDkuNDQ4LTcuNDAxIDIuNjY2LTQuOTE1IDIuMDk0LTEwLjg2NCAyLjA3LTE3LjQ0NC4wNi0xMC43MzUuMDAxLTIxLjQ2OC4wMDEtMzIuMjM3eiIvPjwvc3ZnPg==", breeze:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjYTc4YmZhIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHJlY3QgeD0iNCIgeT0iMTEiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxMCIgcng9IjIiLz48cGF0aCBkPSJNOCAxMVY3YTQgNCAwIDAgMSA4IDB2NCIvPjwvc3ZnPg==", firebase:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjZmZhMDAwIiBkPSJNMTcuNDc0IDEwMy4yNzYgMzMuMjI5IDIuNDYyYTIuOTEgMi45MSAwIDAgMSA1LjQ0LS45MjRsMTYuMjk0IDMwLjM5IDYuNDk0LTEyLjM2NmEyLjkxIDIuOTEgMCAwIDEgNS4xNSAwbDQzLjk3IDgzLjcxNEgxNy40NzRaIi8+PHBhdGggZmlsbD0iI2Y1N2MwMCIgZD0iTTcxLjkwMyA2NC4wMDUgNTQuOTU1IDMxLjkxM2wtMzcuNDgxIDcxLjM2M1oiLz48cGF0aCBmaWxsPSIjZmZjYTI4IiBkPSJNMTEwLjU3NyAxMDMuMjc2IDk4LjUxIDI4LjYwNGEyLjkxMyAyLjkxMyAwIDAgMC0xLjk4NC0yLjI4NiAyLjkwNiAyLjkwNiAwIDAgMC0yLjk0LjcxNGwtNzYuMTEyIDc2LjI0MyA0Mi4xMTUgMjMuNjE4YTguNzI4IDguNzI4IDAgMCAwIDguNTEgMGw0Mi40NzgtMjMuNjE4WiIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjIiIGQ9Ik05OC41MSAyOC42MDRhMi45MTMgMi45MTMgMCAwIDAtMS45ODQtMi4yODYgMi45MDYgMi45MDYgMCAwIDAtMi45NC43MTNMNzguNDc5IDQyLjE3OCA2Ni42IDE5LjU2MmEyLjkxIDIuOTEgMCAwIDAtNS4xNSAwbC02LjQ5NCAxMi4zNjVMMzguNjYyIDEuNTM4QTIuOTEgMi45MSAwIDAgMCAzNS42MDUuMDQ0YTIuOTA3IDIuOTA3IDAgMCAwLTIuMzg0IDIuNDI1TDE3LjQ3NCAxMDMuMjc2aC0uMDUxbC4wNS4wNTguNDE1LjIwNCA3NS42NzYtNzUuNzY0YTIuOTEgMi45MSAwIDAgMSA0LjkzMiAxLjU3MWwxMS45NjUgNzQuMDAzLjExNi0uMDczTDk4LjUxIDI4LjYwM1ptLTgwLjg5OCA3NC41MzRMMzMuMjI4IDMuMTgyQTIuOTEgMi45MSAwIDAgMSAzNS42MTMuNzU2YTIuOTExIDIuOTExIDAgMCAxIDMuMDU3IDEuNDk1bDE2LjI5MiAzMC4zOSA2LjQ5NS0xMi4zNjZhMi45MSAyLjkxIDAgMCAxIDUuMTUgMEw3OC4yNDUgNDIuNDEgMTcuNjEgMTAzLjEzOFoiLz48cGF0aCBmaWxsPSIjYTUyNzE0IiBkPSJNNjguMDk5IDEyNi4xOGE4LjcyOCA4LjcyOCAwIDAgMS04LjUxIDBsLTQyLjAxNS0yMy41NS0uMTAyLjY0NyA0Mi4xMTUgMjMuNjFhOC43MjggOC43MjggMCAwIDAgOC41MSAwbDQyLjQ4LTIzLjYxLS4xMS0uNjctNDIuMzcgMjMuNTc1eiIgb3BhY2l0eT0iLjIiLz48L3N2Zz4K", bootstrap:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImEiIHgxPSI3Ni4wNzkiIHgyPSI1MjMuNDgiIHkxPSIxMC43OTgiIHkyPSIzNjUuOTUiIGdyYWRpZW50VHJhbnNmb3JtPSJ0cmFuc2xhdGUoMS4xMSAxNC42MTMpIHNjYWxlKC4yNDU2NikiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM5MDEzZmUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM2NjEwZjIiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjE5My41MSIgeDI9IjI5My41MSIgeTE9IjEwOS43NCIgeTI9IjI3OC44NyIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgwIDUyKSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2YxZTVmYyIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0iYyIgd2lkdGg9IjE5NyIgaGVpZ2h0PSIyNDkiIHg9IjE2MS45IiB5PSIxMzUuNDYiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiIgZmlsdGVyVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZmVGbG9vZCBmbG9vZC1vcGFjaXR5PSIwIiByZXN1bHQ9IkJhY2tncm91bmRJbWFnZUZpeCIvPjxmZUNvbG9yTWF0cml4IGluPSJTb3VyY2VBbHBoYSIgdmFsdWVzPSIwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAxMjcgMCIvPjxmZU9mZnNldCBkeT0iNCIvPjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjgiLz48ZmVDb2xvck1hdHJpeCB2YWx1ZXM9IjAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAgMCAwIDAuMTUgMCIvPjxmZUJsZW5kIGluMj0iQmFja2dyb3VuZEltYWdlRml4IiByZXN1bHQ9ImVmZmVjdDFfZHJvcFNoYWRvdyIvPjxmZUJsZW5kIGluPSJTb3VyY2VHcmFwaGljIiBpbjI9ImVmZmVjdDFfZHJvcFNoYWRvdyIgcmVzdWx0PSJzaGFwZSIvPjwvZmlsdGVyPjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI2EpIiBkPSJNMTQuOTg1IDI3LjcxMmMtLjIzNy02LjgxNSA1LjA3Mi0xMy4wOTkgMTIuMjQ5LTEzLjA5OWg3My41NGM3LjE3NyAwIDEyLjQ4NiA2LjI4NCAxMi4yNDkgMTMuMDk5LS4yMjggNi41NDYuMDY4IDE1LjAyNiAyLjIwMiAyMS45NCAyLjE0MSA2LjkzNiA1Ljc1MSAxMS4zMTkgMTEuNjY0IDExLjg4M3Y2LjM4N2MtNS45MTMuNTY0LTkuNTIzIDQuOTQ3LTExLjY2NCAxMS44ODMtMi4xMzQgNi45MTQtMi40MyAxNS4zOTQtMi4yMDIgMjEuOTQuMjM3IDYuODE1LTUuMDcyIDEzLjA5OC0xMi4yNDkgMTMuMDk4aC03My41NGMtNy4xNzcgMC0xMi40ODYtNi4yODQtMTIuMjQ5LTEzLjA5OC4yMjgtNi41NDYtLjA2OC0xNS4wMjYtMi4yMDMtMjEuOTQtMi4xNC02LjkzNS01Ljc2LTExLjMxOS0xMS42NzMtMTEuODgzdi02LjM4N2M1LjkxMy0uNTYzIDkuNTMzLTQuOTQ3IDExLjY3My0xMS44ODMgMi4xMzUtNi45MTQgMi40My0xNS4zOTQgMi4yMDMtMjEuOTR6Ii8+PHBhdGggZmlsbD0idXJsKCNiKSIgZD0iTTI2Ny4xIDM2NC40NmM0Ny4yOTcgMCA3NS43OTgtMjMuMTU4IDc1Ljc5OC02MS4zNTUgMC0yOC44NzMtMjAuMzM2LTQ5Ljc3Ni01MC41MzItNTMuMDg1di0xLjIwM2MyMi4xODUtMy42MDkgMzkuNTk0LTI0LjIxMSAzOS41OTQtNDcuMjE5IDAtMzIuNzgzLTI1Ljg4Mi01NC4xMzgtNjUuMzIyLTU0LjEzOGgtODguNzR2MjE3em0tNTQuNjkyLTE4OS40OGg0NS45MTFjMjQuOTU4IDAgMzkuMTMxIDExLjEyOCAzOS4xMzEgMzEuMjc5IDAgMjEuNTA1LTE2LjQ4NCAzMy41MzUtNDYuMzcyIDMzLjUzNWgtMzguNjd6bTAgMTYxLjk2di03MS40MzFoNDUuNjAyYzMyLjY2MSAwIDQ5LjYwOCAxMi4wMyA0OS42MDggMzUuNDkgMCAyMy40NTktMTYuNDg0IDM1Ljk0MS00Ny42MDUgMzUuOTQxeiIgZmlsdGVyPSJ1cmwoI2MpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxLjQ5NCAyLjIwMykgc2NhbGUoLjI0NTY2KSIvPjwvc3ZnPgo=", git:"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjRjM0RjI5IiBkPSJNMTI0LjczNyA1OC4zNzhMNjkuNjIxIDMuMjY0Yy0zLjE3Mi0zLjE3NC04LjMyLTMuMTc0LTExLjQ5NyAwTDQ2LjY4IDE0LjcxbDE0LjUxOCAxNC41MThjMy4zNzUtMS4xMzkgNy4yNDMtLjM3NSA5LjkzMiAyLjMxNCAyLjcwMyAyLjcwNiAzLjQ2MSA2LjYwNyAyLjI5NCA5Ljk5M2wxMy45OTIgMTMuOTkzYzMuMzg1LTEuMTY3IDcuMjkyLS40MTMgOS45OTQgMi4yOTUgMy43OCAzLjc3NyAzLjc4IDkuOSAwIDEzLjY3OWE5LjY3MyA5LjY3MyAwIDAxLTEzLjY4MyAwIDkuNjc3IDkuNjc3IDAgMDEtMi4xMDUtMTAuNTIxTDY4LjU3NCA0Ny45MzNsLS4wMDIgMzQuMzQxYTkuNzA4IDkuNzA4IDAgMDEyLjU1OSAxLjgyOGMzLjc3OCAzLjc3NyAzLjc3OCA5Ljg5OCAwIDEzLjY4My0zLjc3OSAzLjc3Ny05LjkwNCAzLjc3Ny0xMy42NzkgMC0zLjc3OC0zLjc4NC0zLjc3OC05LjkwNSAwLTEzLjY4M2E5LjY1IDkuNjUgMCAwMTMuMTY3LTIuMTFWNDcuMzMzYTkuNTgxIDkuNTgxIDAgMDEtMy4xNjctMi4xMTFjLTIuODYyLTIuODYtMy41NTEtNy4wNi0yLjA4My0xMC41NzZMNDEuMDU2IDIwLjMzMyAzLjI2NCA1OC4xMjNhOC4xMzMgOC4xMzMgMCAwMDAgMTEuNWw1NS4xMTcgNTUuMTE0YzMuMTc0IDMuMTc0IDguMzIgMy4xNzQgMTEuNDk5IDBsNTQuODU4LTU0Ljg1OGE4LjEzNSA4LjEzNSAwIDAwLS4wMDEtMTEuNTAxeiIvPjwvc3ZnPg=="
  };
  const skills = [
    {icon:ICONS.laravel, label:"LARAVEL", pct:85},
    {icon:ICONS.react, label:"REACT", pct:55},
    {icon:ICONS.mysql, label:"MYSQL", pct:80},
    {icon:ICONS.php, label:"PHP OOP", pct:82},
    {icon:ICONS.tailwind, label:"TAILWIND", pct:78},
    {icon:ICONS.javascript, label:"JAVASCRIPT", pct:72},
    {icon:ICONS.breeze, label:"BREEZE", pct:75},
    {icon:ICONS.firebase, label:"FIREBASE", pct:65},
    {icon:ICONS.bootstrap, label:"BOOTSTRAP", pct:75},
    {icon:ICONS.git, label:"GIT", pct:70}
  ];
  const tiltGrid = document.getElementById('tiltGrid');
  skills.forEach(s => {
    const card = document.createElement('div');
    card.className = 'tilt-card';
    card.innerHTML = `
      <div class="tilt-inner">
        <div class="tilt-icon-badge"><img class="tilt-icon" src="${s.icon}" alt="" draggable="false"></div>
        <div class="tilt-label">${s.label}</div>
        <div style="width:60%;">
          <div class="tilt-bar-track"><div class="tilt-bar-fill" data-pct="${s.pct}"></div></div>
          <div class="tilt-pct">${s.pct}%</div>
        </div>
      </div>
    `;
    tiltGrid.appendChild(card);
  });
  const barIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const fill = entry.target;
        fill.style.width = fill.dataset.pct + '%';
        barIO.unobserve(fill);
      }
    });
  }, {threshold:0.5});
  document.querySelectorAll('.tilt-bar-fill').forEach(f => barIO.observe(f));

  // ---- Nav scroll-spy ----
  const sectionIds = ['about','skills','projects','contact'];
  const navLinkMap = {};
  navLinks.querySelectorAll('a').forEach(a => {
    navLinkMap[a.getAttribute('href').slice(1)] = a;
  });
  const spyIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        Object.values(navLinkMap).forEach(a => a.classList.remove('active'));
        const link = navLinkMap[entry.target.id];
        if(link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sectionIds.forEach(id => {
    const sec = document.getElementById(id);
    if(sec) spyIO.observe(sec);
  });

  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:0.15});
  els.forEach(el=>io.observe(el));

  const counters = document.querySelectorAll('.stat-num[data-count]');
  const countIO = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        let cur = 0;
        const step = Math.max(1, Math.round(target/30));
        const tick = () => {
          cur += step;
          if(cur >= target){ el.textContent = target; } else { el.textContent = cur; requestAnimationFrame(tick); }
        };
        tick();
        countIO.unobserve(el);
      }
    });
  },{threshold:0.4});
  counters.forEach(c=>countIO.observe(c));

  const aboutSection = document.getElementById('about');
  for(let i=0;i<16;i++){
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 3 + Math.random()*5;
    p.style.width = size+'px';
    p.style.height = size+'px';
    p.style.left = Math.random()*100+'%';
    p.style.bottom = '-20px';
    p.style.animationDuration = (8 + Math.random()*10)+'s';
    p.style.animationDelay = (Math.random()*10)+'s';
    aboutSection.appendChild(p);
  }

  const projects = [
    {
      name: "Blac Joyaux",
      img: "assets/blacjoyaux.png",
      narrow: false,
      desc: "E-commerce Laravel pour une marque de maroquinerie. Back-end complet réalisé en binôme : schéma à 9 tables, authentification Breeze, rôle admin, panier invité, panel admin, middleware de sécurité (CSP) et rate limiting.",
      tags: ["Laravel", "Eloquent", "Breeze", "Sécurité"],
      github: "https://github.com/Esther-Anato/blac_joyaux"
    },
    {
      name: "CoopEpargne",
      img: "assets/coopepargne.png",
      narrow: false,
      desc: "Application de gestion d'épargne coopérative (Laravel 12 + SQLite). Gestion des membres, cotisations, prêts et remboursements, avec rôles Admin/Membre et graphiques de suivi mensuel. Présentée devant un jury académique.",
      tags: ["Laravel 12", "SQLite", "Chart.js"],
      github: "https://github.com/Esther-Anato/CoopEpargne"
    },
    {
      name: "BabiBNB",
      img: "assets/babibnb.png",
      narrow: false,
      desc: "Plateforme de réservation immobilière pour les communes d'Abidjan. Application mono-page (Tailwind + JS vanilla) : liste d'offres, publication, édition, suppression avec confirmation. Codée en solo dans un cadre académique en binôme.",
      tags: ["HTML/CSS", "Tailwind", "JavaScript"],
      github: "https://github.com/Esther-Anato/babibnb"
    },
    {
      name: "Eco-Bank",
      img: "assets/ecobank.png",
      narrow: false,
      desc: "Simulateur de guichet pour microfinance en PHP orienté objet. Comptes courants (découvert, frais de tenue) et comptes épargne (intérêts, solde minimum), avec classe abstraite et polymorphisme sur la méthode retirer().",
      tags: ["PHP OOP", "POO", "Simulateur"],
      github: "https://github.com/Esther-Anato/eco_bank"
    }
  ];

  const track = document.getElementById('track');
  const dotsWrap = document.getElementById('dots');
  let active = 0;

  projects.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'card3d';
    card.innerHTML = `
      <div class="card-media${p.narrow ? ' narrow' : ''}"><img src="${p.img}" alt="Aperçu de ${p.name}"></div>
      <div class="card-body">
        <div class="card-tag">Projet académique</div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="tag-row">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        <a class="btn-git" href="${p.github}" target="_blank" rel="noopener">Voir sur GitHub ↗</a>
      </div>
    `;
    card.addEventListener('click', () => { if(dragged) return; if(i !== active){ active = i; render(); resetAutoplay(); } });
    track.appendChild(card);

    const dot = document.createElement('div');
    dot.className = 'dot';
    dot.addEventListener('click', () => { active = i; render(); });
    dotsWrap.appendChild(dot);
  });

  function render(){
    const cards = track.querySelectorAll('.card3d');
    const dots = dotsWrap.querySelectorAll('.dot');
    cards.forEach((card, i) => {
      const offset = i - active;
      const abs = Math.abs(offset);
      card.classList.toggle('active', offset === 0);
      if(abs > 2){
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
      } else {
        card.style.opacity = String(1 - abs*0.35);
        card.style.pointerEvents = 'auto';
      }
      card.style.zIndex = String(10 - abs);
      card.style.transform = `translateX(${offset*300}px) translateZ(${-abs*140}px) rotateY(${offset*-32}deg) scale(${1 - abs*0.12})`;
    });
    dots.forEach((d,i)=> d.classList.toggle('active', i===active));
  }
  render();

  document.getElementById('prevBtn').addEventListener('click', () => {
    active = (active - 1 + projects.length) % projects.length; render(); resetAutoplay();
  });
  document.getElementById('nextBtn').addEventListener('click', () => {
    active = (active + 1) % projects.length; render(); resetAutoplay();
  });

  const stage = document.getElementById('stage');
  stage.setAttribute('tabindex','0');

  function go(dir){
    active = (active + dir + projects.length) % projects.length;
    render();
  }

  // ---- Glisser à la main (souris + tactile) ----
  let dragStartX = null, dragged = false;
  stage.addEventListener('pointerdown', e => {
    if(e.target.closest('a, button')) return;
    dragStartX = e.clientX; dragged = false;
    stage.classList.add('dragging');
    stopAutoplay();
  });
  window.addEventListener('pointermove', e => {
    if(dragStartX === null) return;
    if(Math.abs(e.clientX - dragStartX) > 8) dragged = true;
  });
  function endDrag(e){
    if(dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    stage.classList.remove('dragging');
    if(Math.abs(dx) > 50){ go(dx < 0 ? 1 : -1); }
    setTimeout(() => { dragged = false; }, 0);
    startAutoplay();
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // ---- Molette / trackpad horizontal + clavier ----
  let lastWheel = 0;
  stage.addEventListener('wheel', e => {
    if(Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 30){
      e.preventDefault();
      const now = Date.now();
      if(now - lastWheel > 500){ lastWheel = now; go(e.deltaX > 0 ? 1 : -1); resetAutoplay(); }
    }
  }, {passive:false});
  stage.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight'){ go(1); resetAutoplay(); }
    if(e.key === 'ArrowLeft'){ go(-1); resetAutoplay(); }
  });

  // ---- Autoplay ----
  let autoplayTimer = null;
  function stopAutoplay(){ clearInterval(autoplayTimer); autoplayTimer = null; }
  function startAutoplay(){ stopAutoplay(); autoplayTimer = setInterval(() => go(1), 4500); }
  function resetAutoplay(){ startAutoplay(); }
  startAutoplay();
  stage.addEventListener('mouseenter', stopAutoplay);
  stage.addEventListener('mouseleave', () => { if(dragStartX === null) startAutoplay(); });
  dotsWrap.addEventListener('click', resetAutoplay);