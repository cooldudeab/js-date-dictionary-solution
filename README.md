# JS Date Dictionary Solution

### Problem
Given a dictionary where keys are dates (`YYYY-MM-DD`) and values are integers,  
convert it into a dictionary where:
- Keys = Day names (`Mon, Tue, ... Sun`)
- Values = Sum of values for that day
- Missing days are filled with the mean of the nearest previous and next day values.

---

### ✅ Example 1
**Input**
```js
{
  "2020-01-01": 4, "2020-01-02": 4, "2020-01-03": 6,
  "2020-01-04": 8, "2020-01-05": 2, "2020-01-06": -6,
  "2020-01-07": 2, "2020-01-08": -2
}
