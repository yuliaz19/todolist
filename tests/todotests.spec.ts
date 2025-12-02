import { test, expect } from "@playwright/test";
import { ToDoPage } from "./pages/todopage";

let toDoPage: ToDoPage;

test.beforeEach(async ({ page }) => {
  toDoPage = new ToDoPage(page);
  await toDoPage.open();
});

test("verify to do creation", async ({ page }) => {
  await toDoPage.addItems(1);
  await expect(toDoPage.itemLabel).toBeVisible();
});

test("verify to do 2 items creation", async ({ page }) => {
  await toDoPage.addItems(2);
  await expect(toDoPage.itemLabel).toHaveCount(2);
});

test("verify Completed filter", async ({ page }) => {
  await toDoPage.addItems(2);
  await toDoPage.selectCompletedFilter();
  await expect(toDoPage.itemLabel).toHaveCount(0);
});

test("verify Active filter", async ({ page }) => {
  await toDoPage.addItems(2);
  await toDoPage.selectActiveFilter();
  await expect(toDoPage.itemLabel).toHaveCount(2);
});

test("verify All filter", async ({ page }) => {
  await toDoPage.addItems(2);
  await toDoPage.selectAllFilter();
  await expect(toDoPage.itemLabel).toHaveCount(2);
});

test("verify Active filter for completed task", async ({ page }) => {
  await toDoPage.addItems(1);
  await toDoPage.selectToggle();
  await toDoPage.selectActiveFilter();
  await expect(toDoPage.itemLabel).toHaveCount(0);
});

test("verify Active and Completed filter for completed task", async ({
  page,
}) => {
  await toDoPage.addItems(1);
  await toDoPage.selectToggle();
  await toDoPage.selectActiveFilter();
  await expect(toDoPage.itemLabel).toHaveCount(0);
  await toDoPage.selectCompletedFilter();
  await expect(toDoPage.itemLabel).toHaveCount(1);
});

test("verify Clear completed", async ({ page }) => {
  await toDoPage.addItems(1);
  await expect(toDoPage.clearCompletedButton).toBeVisible();
  await expect(toDoPage.itemLabel).toHaveCount(1);
  await toDoPage.selectToggle();
  await toDoPage.clearCompleted();
  await expect(toDoPage.itemLabel).toHaveCount(0);
});

test("verify delete item", async ({ page }) => {
  await toDoPage.addItems(1);
  await toDoPage.itemLabel.hover();
  await toDoPage.deleteItem();
});

test("verify delete 1 (the first)  from 2 items", async ({ page }) => {
  const taskNames = await toDoPage.addItems(2);
  await toDoPage.itemLabel.filter({ hasText: taskNames[0] }).hover();
  await toDoPage.closeItem();
  await expect(toDoPage.itemLabel).toHaveCount(1);
});

test("verify rename item", async ({ page }) => {
  await toDoPage.addItems(1);
  const newTask = await toDoPage.renameItem();
  await expect(toDoPage.itemLabel).toHaveText(newTask);
});
